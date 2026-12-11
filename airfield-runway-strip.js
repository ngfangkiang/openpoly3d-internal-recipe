// Asset: airfield_runway_strip | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 6.0m locked
// 3-layer tarmac/shoulder relief, raised markings, PAPI bank, distance sign & edge beacons

export const meta = {
    id: 'airfield_runway_strip',
    name: 'Airfield Runway Strip',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['airfield', 'runway', 'airport', 'tarmac', 'aviation', 'modular', 'strip'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_tarmac', options: ['international_tarmac', 'naval_carrier_deck', 'arctic_airstrip'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shoulderHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPapiLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'International Runway', values: { colorway: 'international_tarmac', accentColor: '', shoulderHeight: 0.14, dashCount: 3, hasPapiLights: true, nightMode: false } },
        compact_min: { label: 'Open Auxiliary Strip', values: { colorway: 'international_tarmac', accentColor: '', shoulderHeight: 0.10, dashCount: 2, hasPapiLights: false, nightMode: false } },
        grand_max: { label: 'Carrier Flight Deck', values: { colorway: 'naval_carrier_deck', accentColor: '', shoulderHeight: 0.20, dashCount: 4, hasPapiLights: true, nightMode: false } },
        night_or_state: { label: 'Night Approach Strip', values: { colorway: 'international_tarmac', accentColor: '#00E5FF', shoulderHeight: 0.16, dashCount: 3, hasPapiLights: true, nightMode: true } },
        alt_silhouette: { label: 'Arctic Gravel Airstrip', values: { colorway: 'arctic_airstrip', accentColor: '#FF9E2C', shoulderHeight: 0.18, dashCount: 3, hasPapiLights: false, nightMode: false } }
    },
    relatedAssets: ['airport_control_tower', 'airport_fuel_truck', 'airport_radar_array', 'airfield_taxiway_turn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_tarmac', 'naval_carrier_deck', 'arctic_airstrip'], 'international_tarmac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shoulderHeight = clamp(options.shoulderHeight, 0.10, 0.20, 0.14);
    const dashCount = clampInt(options.dashCount, 2, 4, 3);
    const hasPapiLights = options.hasPapiLights !== undefined ? Boolean(options.hasPapiLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, shoulderHeight, dashCount, hasPapiLights, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_tarmac: { tarmac: '#2C313A', shoulder: '#7D8591', coping: '#616873', stripe: '#F4F6F9', hazard: '#F2B830', metal: '#B4C0CC', glow: '#FFAE34', signBg: '#1C2026' },
        naval_carrier_deck: { tarmac: '#262C34', shoulder: '#4D5561', coping: '#39404A', stripe: '#F5C842', hazard: '#E85D2A', metal: '#9AA7B5', glow: '#38E8FF', signBg: '#181C22' },
        arctic_airstrip: { tarmac: '#3E4652', shoulder: '#C8D3DE', coping: '#8F9EAD', stripe: '#FFF8E8', hazard: '#FF7A26', metal: '#AEB9C4', glow: '#FF9E2C', signBg: '#232933' }
    };
    const pal = PALETTES[colorway] || PALETTES.international_tarmac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        tarmacW: 4.4,
        shoulderW: 0.8,
        deckH: 0.18,
        shoulderH: shoulderHeight,
        swH: 0.18 + shoulderHeight,
        markingH: 0.018,
        markingY: 0.18 + 0.007,
        smooth: roleProfile.smoothness || 2.5
    });

    const matTarmac = makeMat('mat_runway_tarmac', 'stone_mineral', {
        color: pal.tarmac, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matShoulder = makeMat('mat_runway_shoulder', 'stone_mineral', {
        color: pal.shoulder, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matCoping = makeMat('mat_runway_coping', 'secondary_trim', {
        color: pal.coping, roughness: 0.72, metalness: 0.04
    });
    const matStripe = makeMat('mat_runway_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.56, metalness: 0.02
    });
    const matHazard = makeMat('mat_runway_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.04
    });
    const matMetal = makeMat('mat_runway_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_runway_housing', 'metal_hardware', {
        color: pal.signBg, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matEdgeLight = makeMat('mat_runway_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matPapiRed = makeMat('mat_papi_red', 'emissive_core', {
        color: '#FF3B3B', roughness: 0.12, metalness: 0.10,
        emissive: '#FF3B3B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B3B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B3B', nightEmissiveIntensity: 1.45
    });
    const matPapiWhite = makeMat('mat_papi_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.10,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.45
    });

    const matSkidDecal = makeCanvasDecal('mat_runway_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < 6; i++) {
            const x = w * (0.24 + (i % 2) * 0.52 + (i - 2.5) * 0.018);
            const grad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.92);
            grad.addColorStop(0, 'rgba(18, 20, 24, 0.0)');
            grad.addColorStop(0.28, 'rgba(18, 20, 24, 0.34)');
            grad.addColorStop(0.72, 'rgba(18, 20, 24, 0.28)');
            grad.addColorStop(1, 'rgba(18, 20, 24, 0.0)');
            ctx.fillStyle = grad;
            ctx.fillRect(x - 10, h * 0.08, 20, h * 0.84);
        }
        ctx.save();
        ctx.fillStyle = 'rgba(244, 246, 249, 0.32)';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('27R', w * 0.5, h * 0.5, w * 0.72);
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: true, polygonOffset: true });

    const matSignDecal = makeCanvasDecal('mat_runway_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2B830';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(26, 26, w * 0.38, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('27R', 26 + w * 0.19, h * 0.52, w * 0.34);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 72px sans-serif';
        ctx.fillText('3000M', w * 0.70, h * 0.52, w * 0.48);
    }, {
        width: 512, height: 256, roughness: 0.38, metalness: 0.05, transparent: false,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_tarmac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_runway_tarmac) matByName.mat_runway_tarmac.color.set(p.tarmac);
        if (matByName.mat_runway_shoulder) matByName.mat_runway_shoulder.color.set(p.shoulder);
        if (matByName.mat_runway_coping) matByName.mat_runway_coping.color.set(p.coping);
        if (matByName.mat_runway_stripe) matByName.mat_runway_stripe.color.set(p.stripe);
        if (matByName.mat_runway_hazard) matByName.mat_runway_hazard.color.set(p.hazard);
        if (matByName.mat_runway_metal) matByName.mat_runway_metal.color.set(p.metal);
        if (matByName.mat_runway_housing) matByName.mat_runway_housing.color.set(p.signBg);
        if (matByName.mat_runway_beacon) {
            matByName.mat_runway_beacon.color.set(g);
            setDayEmissive(matByName.mat_runway_beacon, g, 0.25);
            setNightEmissive(matByName.mat_runway_beacon, g, 1.50);
        }
        if (matByName.mat_runway_sign_decal) {
            setDayEmissive(matByName.mat_runway_sign_decal, '#FFF6E5', 0.0);
            setNightEmissive(matByName.mat_runway_sign_decal, '#FFF6E5', 0.55);
        }
    });

    const tarmacDeck = markNamedPart(makeMesh(
        'runway_tarmac_deck',
        makeRoundedBox(L.tarmacW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTarmac
    ));
    tarmacDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(tarmacDeck);

    mountSurfaceDecal('runway_skid_decal', tarmacDeck, matSkidDecal, [2.8, 4.4], {
        face: '+y', surfaceOffset: 0.0045
    });

    const dashLen = (L.snap / dashCount) * 0.52;
    const dashGeo = makeRoundedBox(0.22, L.markingH, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`runway_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.markingY, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const tdBarGeo = makeRoundedBox(0.26, L.markingH, 0.92, 0.004, 1, 2.6);
    const chevronGeo = makeRoundedBox(0.14, L.markingH, 0.62, 0.004, 1, 2.6);
    const drainGeo = makeRecessedPanel(0.24, 0.055, 0.56, 0.035, 0.036, 0.006, { upAxis: '+y' });
    const lightBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.082, 0], [0.074, 0.04], [0.052, 0.068], [0.036, 0.068], [0.036, 0.115], [0, 0.115]
    ], 10));
    const lightLensGeo = makeLatheProfile([
        [0, 0], [0.044, 0], [0.048, 0.038], [0.032, 0.072], [0, 0.084]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.tarmacW * 0.5 + L.shoulderW * 0.5);

        const shoulder = markNamedPart(makeMesh(
            `runway_shoulder_${tag}`,
            makeRoundedBox(L.shoulderW, L.swH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matShoulder
        ));
        shoulder.position.set(swX, L.swH * 0.5, 0);
        animGroup.add(shoulder);

        const coping = makeMesh(
            `runway_coping_${tag}`,
            makeRoundedBox(0.18, 0.034, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matCoping
        );
        coping.position.set(sgn * (L.tarmacW * 0.5 + L.shoulderW - 0.12), L.swH + 0.007, 0);
        animGroup.add(coping);

        const edgeLine = makeMesh(
            `runway_edge_line_${tag}`,
            makeRoundedBox(0.14, L.markingH, L.snap, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.tarmacW * 0.5 - 0.38), L.markingY, 0);
        animGroup.add(edgeLine);

        for (const [ti, tz] of [-1.72, 1.72].entries()) {
            const td = makeMesh(`runway_touchdown_${tag}_${ti + 1}`, tdBarGeo, matStripe);
            td.position.set(sgn * 1.18, L.markingY, tz);
            animGroup.add(td);
        }

        for (const [ci, cz] of [-1.55, 1.55].entries()) {
            const chev = makeMesh(`shoulder_chevron_${tag}_${ci + 1}`, chevronGeo, matHazard);
            chev.position.set(sgn * (L.tarmacW * 0.5 + 0.38), L.swH + 0.007, cz);
            chev.rotation.y = sgn * 0.45;
            animGroup.add(chev);
        }

        const drain = markNamedPart(makeMesh(`runway_gutter_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.tarmacW * 0.5 - 0.14), L.deckH - 0.022, sgn * 1.25);
        animGroup.add(drain);

        for (const [li, lz] of [-2.0, 0, 2.0].entries()) {
            const lx = sgn * (L.tarmacW * 0.5 + 0.14);
            const base = makeMesh(`edge_light_base_${tag}_${li + 1}`, lightBaseGeo, matHazard);
            base.position.set(lx, L.swH - 0.015, lz);
            animGroup.add(base);

            const lens = makeMesh(`edge_light_lens_${tag}_${li + 1}`, lightLensGeo, matEdgeLight, false);
            lens.position.set(lx, L.swH + 0.095, lz);
            animGroup.add(lens);
        }
    }
    tdBarGeo.dispose();
    chevronGeo.dispose();
    drainGeo.dispose();
    lightBaseGeo.dispose();
    lightLensGeo.dispose();

    if (hasPapiLights) {
        const papiX = L.tarmacW * 0.5 + 0.46;
        const papiPlinth = markNamedPart(makeMesh(
            'papi_concrete_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.09, 1.08, 0.014, 1, 2.5)),
            matCoping
        ));
        papiPlinth.position.set(papiX, L.swH + 0.025, 0.15);
        animGroup.add(papiPlinth);

        const stanchionGeo = makeRoundedBox(0.055, 0.24, 0.055, 0.008, 1, 2.4);
        for (const [pi, pz] of [-0.18, 0.48].entries()) {
            const leg = makeMesh(`papi_stanchion_${pi + 1}`, stanchionGeo, matMetal);
            leg.position.set(papiX, L.swH + 0.16, pz);
            animGroup.add(leg);
        }
        stanchionGeo.dispose();

        const papiHoodGeo = makeRecessedPanel(0.32, 0.22, 0.86, 0.032, 0.05, 0.008, { upAxis: '+z' });
        const papiHood = markNamedPart(makeMesh('papi_light_housing', papiHoodGeo, matHazard));
        papiHood.position.set(papiX, L.swH + 0.34, 0.15);
        animGroup.add(papiHood);

        const papiOpticGeo = makeRoundedBox(0.11, 0.11, 0.05, 0.012, 1, 2.5);
        const papiLens1 = makeMesh('papi_optic_red', papiOpticGeo, matPapiRed, false);
        papiLens1.position.set(papiX - 0.06, L.swH + 0.34, 0.555);
        animGroup.add(papiLens1);

        const papiLens2 = makeMesh('papi_optic_white', papiOpticGeo, matPapiWhite, false);
        papiLens2.position.set(papiX + 0.06, L.swH + 0.34, 0.555);
        animGroup.add(papiLens2);
        papiOpticGeo.dispose();

        const papiJunction = makeMesh(
            'papi_rear_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.14, 0.12, 0.010, 1, 2.4)),
            matDarkMetal
        );
        papiJunction.position.set(papiX, L.swH + 0.32, -0.31);
        animGroup.add(papiJunction);

        const signX = -(L.tarmacW * 0.5 + 0.44);
        const signZ = -0.82;
        const signPostGeo = makeRoundedBox(0.055, 0.28, 0.055, 0.008, 1, 2.4);
        for (const [si, sx] of [signX - 0.22, signX + 0.22].entries()) {
            const post = makeMesh(`runway_sign_post_${si + 1}`, signPostGeo, matMetal);
            post.position.set(sx, L.swH + 0.12, signZ);
            animGroup.add(post);
        }
        signPostGeo.dispose();

        const signCabinet = markNamedPart(makeMesh(
            'runway_distance_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.38, 0.16, 0.014, 1, 2.5)),
            matDarkMetal
        ));
        signCabinet.position.set(signX, L.swH + 0.42, signZ);
        animGroup.add(signCabinet);

        mountSurfaceDecal('runway_sign_face', signCabinet, matSignDecal, [0.68, 0.32], {
            face: '+z', surfaceOffset: 0.0045
        });

        const signBackHatch = makeMesh(
            'runway_sign_rear_hatch',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, 0.04, 0.008, 1, 2.4)),
            matMetal
        );
        signBackHatch.position.set(signX, L.swH + 0.42, signZ - 0.09);
        animGroup.add(signBackHatch);

        const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.068, 0], [0.062, 0.04], [0.046, 0.06], [0.044, 0.38], [0.036, 0.42], [0, 0.43]
        ], 10));
        const collarGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.052, 0.07], [0, 0.07]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [bi, bz] of [-2.55, 2.55].entries()) {
                const bx = sgn * (L.tarmacW * 0.5 + L.shoulderW - 0.18);
                const bol = makeMesh(`hazard_bollard_${tag}_${bi + 1}`, bollardGeo, matHazard);
                bol.position.set(bx, L.swH - 0.015, bz);
                animGroup.add(bol);

                const col = makeMesh(`hazard_bollard_collar_${tag}_${bi + 1}`, collarGeo, matDarkMetal);
                col.position.set(bx, L.swH + 0.22, bz);
                animGroup.add(col);
            }
        }
        bollardGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_runway_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}