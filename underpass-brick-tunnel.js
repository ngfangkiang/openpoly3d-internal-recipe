// Asset: underpass_brick_tunnel | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m brick viaduct underpass tunnel with vaulted ribs, portal keystones, overhead clearance gantry, and night lamps.
// Grid-locked 6.0m road span (entry_port -Z, exit_port +Z) with openable-bore physics colliders.

export const meta = {
    id: 'underpass_brick_tunnel',
    name: 'Underpass Brick Tunnel',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tunnel_span', 'tiling_surface'],
    sceneTags: ['tunnel', 'underpass', 'brick', 'arch', 'viaduct', 'road', 'bridge', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_red_brick', options: ['heritage_red_brick', 'soot_industrial', 'sandstone_viaduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasSafetyRailAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Brick Underpass', values: { colorway: 'heritage_red_brick', accentColor: '', archHeight: 3.6, ribCount: 3, hasSafetyRailAndSign: true, nightMode: false } },
        compact_min: { label: 'Low Bare Culvert', values: { colorway: 'heritage_red_brick', accentColor: '', archHeight: 3.0, ribCount: 2, hasSafetyRailAndSign: false, nightMode: false } },
        grand_max: { label: 'Grand Ribbed Viaduct', values: { colorway: 'sandstone_viaduct', accentColor: '', archHeight: 4.4, ribCount: 5, hasSafetyRailAndSign: true, nightMode: false } },
        night_or_state: { label: 'Night Industrial Bore', values: { colorway: 'soot_industrial', accentColor: '#FF9E2C', archHeight: 3.8, ribCount: 4, hasSafetyRailAndSign: true, nightMode: true } },
        alt_silhouette: { label: 'Open Sandstone Arch', values: { colorway: 'sandstone_viaduct', accentColor: '#00E5FF', archHeight: 3.4, ribCount: 3, hasSafetyRailAndSign: false, nightMode: false } }
    },
    relatedAssets: ['stone_arch_viaduct_bridge', 'urban_subway_entrance_portal', 'railway_steel_truss_span', 'highway_concrete_overpass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_red_brick', 'soot_industrial', 'sandstone_viaduct'], 'heritage_red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 3.0, 4.4, 3.6);
    const ribCount = clampInt(options.ribCount, 2, 5, 3);
    const hasSafetyRailAndSign = options.hasSafetyRailAndSign !== undefined ? Boolean(options.hasSafetyRailAndSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasSafetyRailAndSign, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_red_brick: {
            brick: '#9B4D3A', stone: '#B5ADA0', asphalt: '#2E333B', stripe: '#F2C94C',
            overpass: '#6E6962', iron: '#3A414A', steel: '#A8B4C0', hazard: '#E8A828', glow: '#FF9E2C'
        },
        soot_industrial: {
            brick: '#5C4038', stone: '#767B84', asphalt: '#232830', stripe: '#E5B84B',
            overpass: '#4A4E56', iron: '#2B313A', steel: '#8B96A4', hazard: '#D98E24', glow: '#FF9E2C'
        },
        sandstone_viaduct: {
            brick: '#C49E72', stone: '#DDD2BE', asphalt: '#383C44', stripe: '#F4F0E4',
            overpass: '#8A8172', iron: '#434B54', steel: '#B8C4D0', hazard: '#D95B38', glow: '#FFE0A3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_red_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const springYVal = Math.max(1.55, archHeight * 0.56);
    const topDeckYVal = archHeight + 0.58;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        totalW: 6.0,
        halfW: 3.0,
        innerHalfW: 2.38,
        roadW: 3.56,
        curbW: 0.64,
        deckH: 0.18,
        curbTopY: 0.34,
        archH: archHeight,
        springY: springYVal,
        archRy: archHeight - springYVal,
        topDeckY: topDeckYVal,
        parapetH: 0.56,
        vaultLen: 5.88,
        ribCount,
        hasSafetyRailAndSign
    });

    const smooth = roleProfile.smoothness || 2.5;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matBrick = makeMat('mat_tunnel_brick', 'primary_surface', {
        color: pal.brick, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matStone = makeMat('mat_tunnel_stone', 'secondary_trim', {
        color: pal.stone, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matAsphalt = makeMat('mat_tunnel_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matOverpass = makeMat('mat_overpass_ballast', 'stone_mineral', {
        color: pal.overpass, roughness: 0.87, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matStripe = makeMat('mat_road_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matIron = makeMat('mat_tunnel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matSteel = makeMat('mat_tunnel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_hazard_accent', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matGlow = makeMat('mat_tunnel_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const clearanceText = `${(L.archH - 0.15).toFixed(1)}m MAX`;
    const matSignDecal = makeCanvasDecal('mat_clearance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(18, 18, w - 36, h - 36);
        const stripeW = 36;
        ctx.save();
        ctx.beginPath();
        ctx.rect(18, 18, w - 36, 46);
        ctx.clip();
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 64);
            ctx.lineTo(sx + stripeW, 64);
            ctx.lineTo(sx + stripeW + 32, 18);
            ctx.lineTo(sx + 32, 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = '#1E2228';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('LOW CLEARANCE', w * 0.5, h * 0.46, w - 64);
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText(clearanceText, w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.04,
        transparent: false, polygonOffset: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFE8A0', nightEmissiveIntensity: 0.28
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_red_brick;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tunnel_brick) matByName.mat_tunnel_brick.color.set(p.brick);
        if (matByName.mat_tunnel_stone) matByName.mat_tunnel_stone.color.set(p.stone);
        if (matByName.mat_tunnel_asphalt) matByName.mat_tunnel_asphalt.color.set(p.asphalt);
        if (matByName.mat_overpass_ballast) matByName.mat_overpass_ballast.color.set(p.overpass);
        if (matByName.mat_road_stripe) matByName.mat_road_stripe.color.set(p.stripe);
        if (matByName.mat_tunnel_iron) matByName.mat_tunnel_iron.color.set(p.iron);
        if (matByName.mat_tunnel_steel) matByName.mat_tunnel_steel.color.set(p.steel);
        if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.hazard);
        if (matByName.mat_tunnel_lamp_glow) {
            matByName.mat_tunnel_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_tunnel_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_tunnel_lamp_glow, g, 1.48);
        }
    });

    // 1. Roadway Base Slab, Raised Sidewalks, Markings & Recessed Drains (Strict 6.0m Z)
    const roadSlab = markNamedPart(makeMesh(
        'tunnel_road_deck',
        makeRoundedBox(L.innerHalfW * 2 + 0.08, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadSlab.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadSlab);

    const dashGeo = makeRoundedBox(0.14, 0.016, 1.05, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / 3);
        const dash = makeMesh(`road_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const curbH = L.curbTopY - (L.deckH - 0.02);
    const curbCenterY = (L.deckH - 0.02) + curbH * 0.5;
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.036, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbMesh = markNamedPart(makeMesh(
            `tunnel_sidewalk_${tag}`,
            makeRoundedBox(L.curbW, curbH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matStone
        ));
        curbMesh.position.set(sgn * (L.roadW * 0.5 + L.curbW * 0.5), curbCenterY, 0);
        animGroup.add(curbMesh);

        const edgeLine = makeMesh(
            `road_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`tunnel_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.18), L.deckH - 0.018, sgn * 1.45);
        animGroup.add(drain);

        for (const cz of [-2.1, 0, 2.1]) {
            const ce = makeMesh(`tunnel_cateye_${tag}_${cz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.05), L.deckH + 0.011, cz);
            animGroup.add(ce);
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();

    // 2. Hero Brick Barrel Vault & Spandrel Mass
    const archSegs = 16;
    const vaultPts = [
        [-L.halfW, 0],
        [-L.halfW, L.topDeckY],
        [L.halfW, L.topDeckY],
        [L.halfW, 0],
        [L.innerHalfW, 0],
        [L.innerHalfW, L.springY]
    ];
    for (let i = 1; i < archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        vaultPts.push([Math.cos(ang) * L.innerHalfW, L.springY + Math.sin(ang) * L.archRy]);
    }
    vaultPts.push([-L.innerHalfW, L.springY], [-L.innerHalfW, 0]);

    const vaultGeo = makeBeveledExtrude(vaultPts, L.vaultLen, 0.016, {
        axis: 'z', bevelDepth: 0.015, bevelSegments: 2, creaseDeg: 38
    });
    const brickVault = markNamedPart(makeMesh('tunnel_brick_vault', vaultGeo, matBrick));
    animGroup.add(brickVault);

    // 3. Portal Stone Arch Voussoir Rings, Keystones & Stepped Corner Pilasters (+Z & -Z)
    const ringOuterRx = L.innerHalfW + 0.28;
    const ringOuterRy = L.archRy + 0.28;
    const ringInnerRx = L.innerHalfW - 0.03;
    const ringInnerRy = L.archRy - 0.03;
    const ringPts = [];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        ringPts.push([Math.cos(ang) * ringOuterRx, L.springY + Math.sin(ang) * ringOuterRy]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const ang = (i / archSegs) * Math.PI;
        ringPts.push([Math.cos(ang) * ringInnerRx, L.springY + Math.sin(ang) * ringInnerRy]);
    }
    const portalRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, 0.10, 0.012, {
        axis: 'z', bevelDepth: 0.010, bevelSegments: 2, creaseDeg: 35
    }));
    const keystonePts = [
        [-0.22, L.archH + 0.34],
        [0.22, L.archH + 0.34],
        [0.15, L.archH - 0.06],
        [-0.15, L.archH - 0.06]
    ];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.14, 0.012, {
        axis: 'z', bevelDepth: 0.010, bevelSegments: 2
    }));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, L.topDeckY - 0.04, 0.16, 0.016, 2, smooth));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.38, 0.20, 0.016, 2, smooth));
    const springCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.14, 0.20, 0.014, 2, smooth));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const ringMesh = markNamedPart(makeMesh(`portal_arch_ring_${zTag}`, portalRingGeo, matStone));
        ringMesh.position.set(0, 0, zSgn * 2.91);
        animGroup.add(ringMesh);

        const keyMesh = markNamedPart(makeMesh(`portal_keystone_${zTag}`, keystoneGeo, matStone));
        keyMesh.position.set(0, 0, zSgn * 2.915);
        animGroup.add(keyMesh);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const pilaster = makeMesh(`portal_pilaster_${zTag}_${xTag}`, pilasterGeo, matBrick);
            pilaster.position.set(xSgn * (L.halfW - 0.24), (L.topDeckY - 0.04) * 0.5, zSgn * 2.90);
            animGroup.add(pilaster);

            const pBase = makeMesh(`portal_pilaster_base_${zTag}_${xTag}`, pilasterBaseGeo, matStone);
            pBase.position.set(xSgn * (L.halfW - 0.24), 0.19, zSgn * 2.89);
            animGroup.add(pBase);

            const sCap = makeMesh(`portal_spring_cap_${zTag}_${xTag}`, springCapGeo, matStone);
            sCap.position.set(xSgn * (L.innerHalfW + 0.30), L.springY, zSgn * 2.89);
            animGroup.add(sCap);
        }
    }
    portalRingGeo.dispose();
    keystoneGeo.dispose();
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    springCapGeo.dispose();

    // 4. Interior Structural Vault Ribs, Recessed Service Niches & Wall Bulkhead Lamps
    const ribSegs = 14;
    const ribOuterRx = L.innerHalfW + 0.06;
    const ribOuterRy = L.archRy + 0.06;
    const ribInnerRx = L.innerHalfW - 0.11;
    const ribInnerRy = L.archRy - 0.11;
    const ribPts = [[ribOuterRx, L.curbTopY - 0.02], [ribOuterRx, L.springY]];
    for (let i = 1; i < ribSegs; i++) {
        const ang = (i / ribSegs) * Math.PI;
        ribPts.push([Math.cos(ang) * ribOuterRx, L.springY + Math.sin(ang) * ribOuterRy]);
    }
    ribPts.push([-ribOuterRx, L.springY], [-ribOuterRx, L.curbTopY - 0.02]);
    ribPts.push([-ribInnerRx, L.curbTopY - 0.02], [-ribInnerRx, L.springY]);
    for (let i = ribSegs - 1; i >= 1; i--) {
        const ang = (i / ribSegs) * Math.PI;
        ribPts.push([Math.cos(ang) * ribInnerRx, L.springY + Math.sin(ang) * ribInnerRy]);
    }
    ribPts.push([ribInnerRx, L.springY], [ribInnerRx, L.curbTopY - 0.02]);

    const ribGeo = makeBeveledExtrude(ribPts, 0.22, 0.012, { axis: 'z', bevelDepth: 0.010, bevelSegments: 1 });
    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.30, 0.016, 1, 2.5));
    const lampLensGeo = makeRoundedBox(0.06, 0.14, 0.22, 0.012, 1, 2.5);

    const spanInterior = L.vaultLen - 1.4;
    for (let i = 0; i < L.ribCount; i++) {
        const t = L.ribCount === 1 ? 0.5 : i / (L.ribCount - 1);
        const rz = -spanInterior * 0.5 + t * spanInterior;
        const rib = markNamedPart(makeMesh(`tunnel_vault_rib_${i + 1}`, ribGeo, matStone));
        rib.position.set(0, 0, rz);
        animGroup.add(rib);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const lampX = xSgn * (L.innerHalfW - 0.04);
            const lampY = L.springY + 0.16;
            const housing = makeMesh(`tunnel_lamp_cage_${i + 1}_${xTag}`, lampHousingGeo, matIron);
            housing.position.set(lampX, lampY, rz);
            housing.rotation.z = xSgn * 0.24;
            animGroup.add(housing);

            const lens = makeMesh(`tunnel_lamp_lens_${i + 1}_${xTag}`, lampLensGeo, matGlow, false);
            lens.position.set(lampX - xSgn * 0.055, lampY - 0.015, rz);
            lens.rotation.z = xSgn * 0.24;
            animGroup.add(lens);
        }
    }
    ribGeo.dispose();
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    const nicheGeoL = makeRecessedPanel(0.09, 0.72, 0.56, 0.05, 0.06, 0.008, { upAxis: '-x' });
    const nicheGeoR = makeRecessedPanel(0.09, 0.72, 0.56, 0.05, 0.06, 0.008, { upAxis: '+x' });
    const nicheL = markNamedPart(makeMesh('tunnel_service_niche_l', nicheGeoL, matIron));
    nicheL.position.set(L.innerHalfW - 0.02, 1.05, 0.65);
    animGroup.add(nicheL);
    const nicheR = markNamedPart(makeMesh('tunnel_service_niche_r', nicheGeoR, matIron));
    nicheR.position.set(-(L.innerHalfW - 0.02), 1.05, -0.65);
    animGroup.add(nicheR);
    nicheGeoL.dispose();
    nicheGeoR.dispose();

    // 5. Upper Overpass Viaduct Deck, Stone Cornices, Parapet Walls & Cross-Span Rails (Top-Down Hero Detail)
    const ballastBed = markNamedPart(makeMesh(
        'overpass_ballast_bed',
        makeRoundedBox(L.totalW, 0.18, 4.92, 0.02, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matOverpass
    ));
    ballastBed.position.set(0, L.topDeckY + 0.08, 0);
    animGroup.add(ballastBed);

    const sleeperGeo = makeRoundedBox(0.20, 0.09, 2.35, 0.010, 1, 2.4);
    for (let sx = -2.5; sx <= 2.51; sx += 0.625) {
        const sleeper = makeMesh(`overpass_sleeper_${Math.round((sx + 3) * 10)}`, sleeperGeo, matIron);
        sleeper.position.set(sx, L.topDeckY + 0.18, 0);
        animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, 0.09, 0.08, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }));
    for (const rz of [-0.72, 0.72]) {
        const rail = markNamedPart(makeMesh(`overpass_steel_rail_${rz > 0 ? 'front' : 'back'}`, railGeo, matSteel));
        rail.position.set(0, L.topDeckY + 0.255, rz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.02, 0.16, 0.56, 0.016, 2, smooth));
    const parapetGeo = makeRoundedBox(L.totalW - 0.08, L.parapetH, 0.36, 0.016, 2, smooth);
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.02, 0.12, 0.46, 0.016, 2, smooth));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const cornice = markNamedPart(makeMesh(`viaduct_cornice_${zTag}`, corniceGeo, matStone));
        cornice.position.set(0, L.topDeckY + 0.06, zSgn * 2.71);
        animGroup.add(cornice);

        const parapet = markNamedPart(makeMesh(`viaduct_parapet_${zTag}`, parapetGeo, matBrick));
        parapet.position.set(0, L.topDeckY + 0.12 + L.parapetH * 0.5, zSgn * 2.74);
        animGroup.add(parapet);

        const coping = markNamedPart(makeMesh(`viaduct_coping_${zTag}`, copingGeo, matStone));
        coping.position.set(0, L.topDeckY + 0.12 + L.parapetH + 0.05, zSgn * 2.74);
        animGroup.add(coping);
    }
    corniceGeo.dispose();
    parapetGeo.dispose();
    copingGeo.dispose();

    // 6. Optional Safety Railings, Clearance Signs & Portal Bumper Bollards
    if (L.hasSafetyRailAndSign) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.46, 0.06, 0.008, 1, 2.5));
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.28, 0.045, 0.045, 0.008, 1, 2.5));
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.62, 0.08, 0.014, 2, 2.6));
        const bracketGeo = makeRoundedBox(0.07, 0.12, 0.14, 0.008, 1, 2.5);
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.72, 0.14, 0.028, 2, 2.6));
        const bollardBandGeo = makeRoundedBox(0.152, 0.14, 0.152, 0.026, 2, 2.6);

        const railBaseY = L.topDeckY + 0.12 + L.parapetH + 0.10;
        const signY = L.topDeckY + 0.24;

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            for (const px of [-2.76, -1.38, 0, 1.38, 2.76]) {
                const post = makeMesh(`parapet_rail_post_${zTag}_${Math.round((px + 3) * 10)}`, postGeo, matIron);
                post.position.set(px, railBaseY + 0.22, zSgn * 2.74);
                animGroup.add(post);
            }
            for (const ryOff of [0.22, 0.42]) {
                const bar = makeMesh(`parapet_rail_bar_${zTag}_${Math.round(ryOff * 100)}`, barGeo, matIron);
                bar.position.set(0, railBaseY + ryOff, zSgn * 2.74);
                animGroup.add(bar);
            }

            const signBoard = markNamedPart(makeMesh(`clearance_sign_board_${zTag}`, signBoardGeo, matIron));
            signBoard.position.set(0, signY, zSgn * 2.94);
            animGroup.add(signBoard);

            mountSurfaceDecal(`clearance_sign_decal_${zTag}`, signBoard, matSignDecal, [1.46, 0.54], {
                face: zSgn > 0 ? '+z' : '-z',
                surfaceOffset: 0.0045,
                parent: animGroup
            });

            for (const bx of [-0.52, 0.52]) {
                const br = makeMesh(`sign_bracket_${zTag}_${bx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
                br.position.set(bx, signY, zSgn * 2.86);
                animGroup.add(br);
            }

            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const bx = xSgn * (L.roadW * 0.5 + 0.20);
                const bz = zSgn * 2.72;
                const bollard = markNamedPart(makeMesh(`portal_bollard_${zTag}_${xTag}`, bollardGeo, matIron));
                bollard.position.set(bx, L.curbTopY + 0.34, bz);
                animGroup.add(bollard);

                const band = makeMesh(`portal_bollard_band_${zTag}_${xTag}`, bollardBandGeo, matHazard);
                band.position.set(bx, L.curbTopY + 0.52, bz);
                animGroup.add(band);
            }
        }
        postGeo.dispose();
        barGeo.dispose();
        signBoardGeo.dispose();
        bracketGeo.dispose();
        bollardGeo.dispose();
        bollardBandGeo.dispose();
    }

    // 7. Standard Road Ports & Open-Bore Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_road_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.halfW, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    const wallThick = L.halfW - L.innerHalfW;
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_abutment_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.innerHalfW + wallThick * 0.5), L.topDeckY * 0.5, 0],
            halfExtents: [wallThick * 0.5, L.topDeckY * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }
    const roofThick = (L.topDeckY + L.parapetH + 0.24) - L.archH;
    addCollider({
        name: 'col_overpass_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archH + roofThick * 0.5, 0],
        halfExtents: [L.halfW, roofThick * 0.5, L.halfSnap],
        layer: 'architecture'
    });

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