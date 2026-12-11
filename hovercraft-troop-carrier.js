// Asset: hovercraft_troop_carrier | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivots: chassis, bow_ramp, fans, rudders, radar, turret
// Features: Segmented air-cushion skirt, hydraulic bow assault ramp, 6-seat troop bay, twin ducted fans, elevated autocannon

export const meta = {
    id: 'hovercraft_troop_carrier',
    name: 'Hovercraft Troop Carrier',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'troop_transport', 'openable_ramp', 'turret_weapon'],
    sceneTags: ['vehicle', 'military', 'hovercraft', 'amphibious', 'troop_carrier', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_assault', options: ['olive_assault', 'naval_slate', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Assault', values: { colorway: 'olive_assault', accentColor: '', hullLength: 5.4, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon', values: { colorway: 'naval_slate', accentColor: '', hullLength: 4.8, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Landing Open', values: { colorway: 'olive_assault', accentColor: '', hullLength: 6.0, hasRoofTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Amphibious', values: { colorway: 'naval_slate', accentColor: '#00E5FF', hullLength: 5.4, hasRoofTurret: true, openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Cargo Open', values: { colorway: 'arctic_ops', accentColor: '#FF9E2C', hullLength: 5.7, hasRoofTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['amphibious_beach_barricade', 'tactical_command_tent', 'coastal_radar_station', 'armored_marine_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston, buildElevatedTurret,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_assault', 'naval_slate', 'arctic_ops'], 'olive_assault');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.0, 5.4);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_assault: { hull: '#556347', armor: '#3D4735', deck: '#474F44', accent: '#D4A24C', stripe: '#E8B84B', light: '#FF9E2C' },
        naval_slate: { hull: '#5E6C7A', armor: '#3B4550', deck: '#444E58', accent: '#C8D4E0', stripe: '#E63946', light: '#00E5FF' },
        arctic_ops: { hull: '#D8E2EA', armor: '#6E7D8C', deck: '#56626E', accent: '#E07A2E', stripe: '#E07A2E', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_assault;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 2.86 * S,
        hullHalfW: 1.43 * S,
        skirtH: 0.44 * S,
        deckBotY: 0.40 * S,
        deckH: 0.34 * S,
        deckTopY: 0.74 * S,
        bulwarkH: 0.76 * S,
        bulwarkThick: 0.24 * S,
        bayInnerHalfW: 1.04 * S,
        bayFrontZ: (hullLength * 0.5 - 0.32) * S,
        bayRearZ: -0.08 * S,
        rampHingeZ: (hullLength * 0.5 - 0.26) * S,
        rampH: 1.00 * S,
        rampW: 2.02 * S,
        bridgeFrontZ: -0.06 * S,
        bridgeRearZ: -1.32 * S,
        bridgeW: 1.66 * S,
        bridgeH: 1.18 * S,
        bridgeRoofY: 1.92 * S,
        rFan: 0.54 * S,
        rShroudOuter: 0.65 * S,
        shroudDepth: 0.46 * S,
        fanCenterX: 0.76 * S,
        fanCenterY: 1.44 * S,
        fanCenterZ: (-hullLength * 0.5 + 0.64) * S,
        rRadar: 0.28 * S,
        rBollard: 0.052 * S,
        hasRoofTurret: hasRoofTurret ? 1 : 0
    });

    const matHull = makeMat('mat_hc_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_hc_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.64, metalness: 0.14, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_hc_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.74, metalness: 0.10, microKind: 'knurled_grip'
    });
    const matSkirt = makeMat('mat_hc_skirt', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoBottom: 0.68, aoTop: 1.0
    });
    const matMetal = makeMat('mat_hc_metal', 'metal_hardware', {
        color: '#4E5660', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFanMetal = makeMat('mat_hc_fan_metal', 'metal_hardware', {
        color: '#7E8894', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_hc_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matAccent = makeMat('mat_hc_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.18
    });
    const matGlass = makeMat('mat_hc_glass', 'glass_clear', {
        color: '#7EC4E0', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_hc_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_hc_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_hc_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.28,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const hullDecalMat = makeCanvasDecal('mat_hc_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 18, w - 28, 18);
        ctx.fillRect(14, h - 36, w - 28, 18);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LCAC-07', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.05, alphaTest: 0.35 });

    const rampHazardMat = makeCanvasDecal('mat_hc_ramp_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8B84B';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 30, h);
            ctx.lineTo(i + 30 + h * 0.65, 0);
            ctx.lineTo(i + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(w * 0.26, h * 0.2, w * 0.48, h * 0.6);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION RAMP', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.05, transparent: false });

    const dashScreenMat = makeCanvasDecal('mat_hc_dash_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.5);
        ctx.lineTo(w * 0.30 + h * 0.26, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CUSHION 98%', w * 0.56, h * 0.38, w * 0.40);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('HDG 042 DEG', w * 0.56, h * 0.68, w * 0.40);
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.05, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_assault;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hc_hull) matByName.mat_hc_hull.color.set(p.hull);
        if (matByName.mat_hc_armor) matByName.mat_hc_armor.color.set(p.armor);
        if (matByName.mat_hc_deck) matByName.mat_hc_deck.color.set(p.deck);
        if (matByName.mat_hc_accent) matByName.mat_hc_accent.color.set(p.accent);
        if (matByName.mat_hc_light) {
            matByName.mat_hc_light.color.set(lx);
            setDayEmissive(matByName.mat_hc_light, lx, 0.32);
            setNightEmissive(matByName.mat_hc_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Inflated Segmented Air-Cushion Skirt (Ground Contact at Y=0)
    const skirtCoreGeo = makeRoundedBox(L.hullW * 0.96, L.skirtH, L.hullLen * 0.95, 0.16 * S, 3, 2.2, 0.96);
    const skirtCore = markNamedPart(makeMesh('air_cushion_skirt_core', skirtCoreGeo, matSkirt));
    skirtCore.position.set(0, L.skirtH * 0.5, 0);
    chassisPivot.add(skirtCore);
    skirtCoreGeo.dispose();

    const apronRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 1.02, 0.11 * S, L.hullLen * 0.99, 0.04 * S, 2, 2.4));
    const apronRim = makeMesh('skirt_spray_apron', apronRimGeo, matArmor);
    apronRim.position.set(0, L.skirtH - 0.02 * S, 0);
    chassisPivot.add(apronRim);
    apronRimGeo.dispose();

    const fingerGeo = makeRoundedBox(0.20 * S, L.skirtH * 0.92, 0.36 * S, 0.075 * S, 2, 2.2, 0.92);
    const sideCount = Math.max(8, Math.round(hullLength * 1.85));
    const sideSpanZ = L.hullLen * 0.78;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < sideCount; i++) {
            const u = sideCount > 1 ? i / (sideCount - 1) - 0.5 : 0;
            const seg = makeMesh(`skirt_finger_${tag}_${i}`, fingerGeo, matSkirt);
            seg.position.set(sgn * (L.hullHalfW - 0.03 * S), L.skirtH * 0.46, u * sideSpanZ);
            chassisPivot.add(seg);
        }
    }
    fingerGeo.dispose();

    const endFingerGeo = makeRoundedBox(0.32 * S, L.skirtH * 0.92, 0.22 * S, 0.075 * S, 2, 2.2, 0.92);
    for (const [endTag, zSign] of [['bow', 1], ['stern', -1]]) {
        for (let i = 0; i < 7; i++) {
            const u = i / 6 - 0.5;
            const seg = makeMesh(`skirt_finger_${endTag}_${i}`, endFingerGeo, matSkirt);
            seg.position.set(u * (L.hullW * 0.76), L.skirtH * 0.46, zSign * (L.hullHalfL - 0.06 * S));
            chassisPivot.add(seg);
        }
    }
    endFingerGeo.dispose();

    // 2. Main Armored Hull Raft & Recessed Forward Troop Bay
    const hullDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.98, L.deckH, L.hullLen * 0.96, 0.045 * S, 2, 2.5));
    const hullDeck = markNamedPart(makeMesh('armored_main_hull', hullDeckGeo, matHull));
    hullDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    chassisPivot.add(hullDeck);
    hullDeckGeo.dispose();

    const bayFloorLen = L.bayFrontZ - L.bayRearZ;
    const bayFloorCenterZ = (L.bayFrontZ + L.bayRearZ) * 0.5;
    const bayFloor = makeMesh('troop_bay_floor', makeRoundedBox(L.bayInnerHalfW * 2.02, 0.06 * S, bayFloorLen, 0.012 * S, 1, 2.6), matDeck);
    bayFloor.position.set(0, L.deckTopY + 0.012 * S, bayFloorCenterZ);
    chassisPivot.add(bayFloor);

    const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bulwarkThick, L.bulwarkH, bayFloorLen + 0.24 * S, 0.032 * S, 2, 2.5, 0.92));
    const sideArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.bulwarkH * 0.72, bayFloorLen * 0.84, 0.018 * S, 2, 2.6));
    const benchGeo = makeRoundedBox(0.32 * S, 0.06 * S, bayFloorLen * 0.78, 0.014 * S, 2, 2.5);
    const sideHullMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`troop_bulwark_${tag}`, bulwarkGeo, matHull));
        wall.position.set(sgn * (L.bayInnerHalfW + L.bulwarkThick * 0.5), L.deckTopY + L.bulwarkH * 0.5 - 0.02 * S, bayFloorCenterZ - 0.06 * S);
        chassisPivot.add(wall);

        const armorPlate = makeMesh(`reactive_side_armor_${tag}`, sideArmorGeo, matArmor);
        armorPlate.position.set(sgn * (L.bayInnerHalfW + L.bulwarkThick + 0.025 * S), L.deckTopY + L.bulwarkH * 0.46, bayFloorCenterZ - 0.04 * S);
        chassisPivot.add(armorPlate);
        sideHullMeshes.push({ mesh: armorPlate, face: sgn > 0 ? '+x' : '-x', tag });

        const bench = makeMesh(`troop_bench_${tag}`, benchGeo, matAccent);
        bench.position.set(sgn * (L.bayInnerHalfW - 0.16 * S), L.deckTopY + 0.34 * S, bayFloorCenterZ - 0.06 * S);
        chassisPivot.add(bench);

        for (let s = 0; s < 3; s++) {
            const seatZ = bayFloorCenterZ - 0.58 * S + s * 0.56 * S;
            makeStrutBetween(`bench_leg_${tag}_${s}`, [sgn * (L.bayInnerHalfW - 0.24 * S), L.deckTopY, seatZ], [sgn * (L.bayInnerHalfW - 0.24 * S), L.deckTopY + 0.33 * S, seatZ], 0.024 * S, matMetal, { parent: chassisPivot });
            const seatIdx = (sgn > 0 ? 1 : 4) + s;
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sgn * (L.bayInnerHalfW - 0.22 * S), L.deckTopY + 0.39 * S, seatZ], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], { accepts: ['character_rider'] });
        }

        makeStrutBetween(`bulwark_rail_${tag}`, [sgn * (L.bayInnerHalfW + 0.04 * S), L.deckTopY + L.bulwarkH + 0.08 * S, L.bayRearZ + 0.14 * S], [sgn * (L.bayInnerHalfW + 0.04 * S), L.deckTopY + L.bulwarkH + 0.08 * S, L.bayFrontZ - 0.14 * S], 0.020 * S, matMetal, { parent: chassisPivot });
        for (const pz of [L.bayRearZ + 0.16 * S, bayFloorCenterZ, L.bayFrontZ - 0.16 * S]) {
            makeStrutBetween(`bulwark_post_${tag}_${Math.round(pz * 10)}`, [sgn * (L.bayInnerHalfW + 0.04 * S), L.deckTopY + L.bulwarkH - 0.03 * S, pz], [sgn * (L.bayInnerHalfW + 0.04 * S), L.deckTopY + L.bulwarkH + 0.08 * S, pz], 0.018 * S, matMetal, { parent: chassisPivot });
        }

        const hlHousing = makeMesh(`bow_floodlight_box_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.14 * S, 0.022 * S, 0.045 * S, 0.008 * S), matArmor);
        hlHousing.position.set(sgn * (L.bayInnerHalfW + L.bulwarkThick * 0.5), L.deckTopY + L.bulwarkH - 0.12 * S, L.bayFrontZ + 0.04 * S);
        const hlLens = makeMesh(`bow_floodlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * (L.bayInnerHalfW + L.bulwarkThick * 0.5), L.deckTopY + L.bulwarkH - 0.12 * S, L.bayFrontZ + 0.105 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.018 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.hullHalfW - 0.06 * S), L.deckTopY + 0.16 * S, L.bayFrontZ - 0.10 * S);
        chassisPivot.add(hlHousing, hlLens, navLight);
    }
    bulwarkGeo.dispose();
    sideArmorGeo.dispose();
    benchGeo.dispose();

    for (const item of sideHullMeshes) {
        mountSurfaceDecal(`decal_hull_id_${item.tag}`, item.mesh, hullDecalMat, [1.28 * S, 0.44 * S], {
            face: item.face, surfaceOffset: 0.006 * S, conformToSurface: 'auto'
        });
    }

    // 3. Articulated Hydraulic Bow Assault Ramp (OpenAmount -> +X Forward Lowering)
    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.deckTopY - 0.02 * S, L.rampHingeZ], {
        role: 'ramp_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 128] }, defaultOpenRatio: openAmount
    }));
    const rampOpenRad = openAmount * (128 * Math.PI / 180);
    const rampHost = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [rampOpenRad, 0, 0] });

    const rampSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.12 * S, 0.024 * S, 2, 2.5));
    const rampSlab = markNamedPart(makeMesh('bow_assault_ramp', rampSlabGeo, matArmor));
    rampSlab.position.set(0, L.rampH * 0.5, 0);
    rampHost.add(rampSlab);
    rampSlabGeo.dispose();

    const rampToeGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.05 * S, 0.11 * S], [0, 0.11 * S]], L.rampW * 0.96, 0.012 * S, { axis: 'x' });
    const rampToe = makeMesh('bow_ramp_toe_lip', rampToeGeo, matMetal);
    rampToe.rotation.z = Math.PI * 0.5;
    rampToe.position.set(0, L.rampH - 0.02 * S, 0.05 * S);
    rampHost.add(rampToe);
    rampToeGeo.dispose();

    const treadRibGeo = makeRoundedBox(L.rampW * 0.88, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 5; r++) {
        const rib = makeMesh(`ramp_tread_rib_${r}`, treadRibGeo, matMetal);
        rib.position.set(0, (0.16 + r * 0.17) * L.rampH, -0.062 * S);
        rampHost.add(rib);
    }
    treadRibGeo.dispose();

    mountSurfaceDecal('decal_ramp_hazard', rampSlab, rampHazardMat, [L.rampW * 0.86, 0.24 * S], {
        face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.24 * S]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`ramp_hinge_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4), matMetal);
        hingeKnuckle.position.set(sgn * (L.rampW * 0.36), L.deckTopY - 0.02 * S, L.rampHingeZ);
        chassisPivot.add(hingeKnuckle);

        const lug = makeMesh(`ramp_piston_lug_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.10 * S, 0.015 * S, 1, 2.4), matMetal);
        lug.position.set(sgn * (L.rampW * 0.46), L.rampH * 0.56, -0.06 * S);
        rampHost.add(lug);

        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot,
            [sgn * (L.bayInnerHalfW - 0.04 * S), L.deckTopY + L.bulwarkH * 0.68, L.rampHingeZ - 0.62 * S],
            rampHost,
            [sgn * (L.rampW * 0.46), L.rampH * 0.56, -0.06 * S],
            [0.028 * S, 0.017 * S],
            { cylinder: matMetal, rod: matChrome },
            { maxStrokeRatio: 2.6 }
        );
    }

    // 4. Armored Command Wheelhouse / Bridge (Mid-Aft Superstructure)
    const bridgeLen = L.bridgeFrontZ - L.bridgeRearZ;
    const bridgeCenterZ = (L.bridgeFrontZ + L.bridgeRearZ) * 0.5;
    const bridgeLowerH = 0.56 * S;
    const bridgeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, bridgeLowerH, bridgeLen, 0.04 * S, 2, 2.5, 0.94));
    const bridgeBase = markNamedPart(makeMesh('command_bridge_base', bridgeBaseGeo, matHull));
    bridgeBase.position.set(0, L.deckTopY + bridgeLowerH * 0.5 - 0.02 * S, bridgeCenterZ);
    chassisPivot.add(bridgeBase);
    bridgeBaseGeo.dispose();

    const bridgeUpperY = L.deckTopY + bridgeLowerH - 0.02 * S;
    const bridgeUpperH = L.bridgeRoofY - bridgeUpperY - 0.08 * S;
    const bridgeRoofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.88, 0.10 * S, bridgeLen * 0.84, 0.028 * S, 2, 2.5));
    const bridgeRoofCap = markNamedPart(makeMesh('command_bridge_roof', bridgeRoofCapGeo, matArmor));
    bridgeRoofCap.position.set(0, L.bridgeRoofY - 0.04 * S, bridgeCenterZ - 0.04 * S);
    chassisPivot.add(bridgeRoofCap);
    bridgeRoofCapGeo.dispose();

    // Open-Pillar Glazed Armored Wheelhouse with Visible Interior Helm & Console
    const pillarPos = [
        [L.bridgeW * 0.41, L.bridgeFrontZ - 0.10 * S],
        [-L.bridgeW * 0.41, L.bridgeFrontZ - 0.10 * S],
        [L.bridgeW * 0.41, L.bridgeRearZ + 0.12 * S],
        [-L.bridgeW * 0.41, L.bridgeRearZ + 0.12 * S],
        [0, L.bridgeFrontZ - 0.06 * S]
    ];
    for (let i = 0; i < pillarPos.length; i++) {
        const [px, pz] = pillarPos[i];
        const topZ = i < 2 || i === 4 ? pz - 0.10 * S : pz;
        makeStrutBetween(`bridge_pillar_${i}`, [px, bridgeUpperY - 0.02 * S, pz], [px * 0.92, L.bridgeRoofY - 0.05 * S, topZ], 0.036 * S, matArmor, { parent: chassisPivot });
    }

    const rearBulkhead = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.84, bridgeUpperH + 0.04 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matHull);
    rearBulkhead.position.set(0, bridgeUpperY + bridgeUpperH * 0.5, L.bridgeRearZ + 0.12 * S);
    chassisPivot.add(rearBulkhead);

    const windshield = makeMesh('bridge_windshield', makeRoundedBox(L.bridgeW * 0.80, bridgeUpperH * 0.92, 0.032 * S, 0.008 * S, 1, 2.5), matGlass, false);
    windshield.userData.aoOccluder = false;
    windshield.position.set(0, bridgeUpperY + bridgeUpperH * 0.48, L.bridgeFrontZ - 0.12 * S);
    windshield.rotation.x = -0.18;
    chassisPivot.add(windshield);

    const sideWinGeo = makeRoundedBox(0.03 * S, bridgeUpperH * 0.88, bridgeLen * 0.68, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`bridge_side_window_${sgn > 0 ? 'l' : 'r'}`, sideWinGeo, matGlass, false);
        sw.userData.aoOccluder = false;
        sw.position.set(sgn * (L.bridgeW * 0.40), bridgeUpperY + bridgeUpperH * 0.48, bridgeCenterZ);
        chassisPivot.add(sw);
    }
    sideWinGeo.dispose();

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(L.bridgeW * 0.68, 0.28 * S, 0.34 * S, 0.02 * S, 2, 2.5), matArmor);
    helmConsole.position.set(0, bridgeUpperY + 0.06 * S, L.bridgeFrontZ - 0.32 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('decal_helm_mfd', helmConsole, dashScreenMat, [0.52 * S, 0.18 * S], {
        face: '+y', surfaceOffset: 0.005 * S
    });

    const helmSeat = makeMesh('bridge_helm_seat', makeRoundedBox(0.42 * S, 0.52 * S, 0.38 * S, 0.04 * S, 2, 2.4), matDeck);
    helmSeat.position.set(-0.22 * S, bridgeUpperY + 0.12 * S, bridgeCenterZ - 0.16 * S);
    chassisPivot.add(helmSeat);
    addSocket('driver_seat', chassisPivot, [-0.22 * S, bridgeUpperY + 0.16 * S, bridgeCenterZ - 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });

    // 5. Rear Engine Deck, Side Intakes & Twin Ducted Propulsion Fans + Steering Rudders
    const engDeckLen = L.bridgeRearZ - (-L.hullHalfL + 0.22 * S);
    const engDeckCenterZ = (L.bridgeRearZ + (-L.hullHalfL + 0.22 * S)) * 0.5;
    const engDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.46 * S, engDeckLen, 0.04 * S, 2, 2.5));
    const engDeck = markNamedPart(makeMesh('rear_engine_housing', engDeckGeo, matArmor));
    engDeck.position.set(0, L.deckTopY + 0.21 * S, engDeckCenterZ);
    chassisPivot.add(engDeck);
    engDeckGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(0.10 * S, 0.30 * S, engDeckLen * 0.62, 0.024 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matMetal);
        intake.position.set(sgn * (L.hullW * 0.43 + 0.02 * S), L.deckTopY + 0.24 * S, engDeckCenterZ);
        chassisPivot.add(intake);
    }

    // Hollow Watertight Annular Fan Shroud (Lathe Loop)
    const rIn = L.rFan + 0.03 * S;
    const rOut = L.rShroudOuter;
    const halfD = L.shroudDepth * 0.5;
    const shroudPts = [
        [rIn, -halfD],
        [rOut * 0.96, -halfD],
        [rOut, -halfD * 0.55],
        [rOut, halfD * 0.55],
        [rOut * 0.95, halfD],
        [rIn + 0.025 * S, halfD],
        [rIn, halfD * 0.65],
        [rIn, -halfD * 0.65],
        [rIn, -halfD]
    ];
    const shroudGeo = makeLatheProfile(shroudPts, 24);
    shroudGeo.rotateX(Math.PI * 0.5);

    const hubPts = [[0, -0.14 * S], [0.11 * S, -0.14 * S], [0.12 * S, 0.08 * S], [0.05 * S, 0.22 * S], [0, 0.24 * S]];
    const hubGeo = makeLatheProfile(hubPts, 14);
    hubGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeLoftSurface(
        [[0, 0.09 * S, 0], [0, L.rFan * 0.55, 0], [0, L.rFan * 0.96, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.14 * S, twistDeg: 32 },
            { t: 0.5, profile: 'airfoil', thickness: 0.024 * S, chord: 0.16 * S, twistDeg: 24 },
            { t: 1, profile: 'airfoil', thickness: 0.014 * S, chord: 0.11 * S, twistDeg: 18 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const rudderGeo = makeLoftSurface(
        [[0, -L.rFan * 0.84, 0], [0, 0, 0], [0, L.rFan * 0.84, 0]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.046 * S, chord: 0.30 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S }
        ],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    for (const [idx, sgn] of [[1, 1], [2, -1]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.fanCenterX;
        const fy = L.fanCenterY;
        const fz = L.fanCenterZ;

        const shroud = markNamedPart(makeMesh(`fan_shroud_${tag}`, shroudGeo, matHull));
        shroud.position.set(fx, fy, fz);
        chassisPivot.add(shroud);

        const pylon = makeMesh(`fan_pylon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.44 * S, 0.028 * S, 2, 2.5)), matArmor);
        pylon.position.set(fx, fy - L.rShroudOuter + 0.02 * S, fz);
        chassisPivot.add(pylon);

        for (let st = 0; st < 3; st++) {
            const ang = (st * Math.PI * 2) / 3 + Math.PI * 0.5;
            makeStrutBetween(
                `fan_stator_${tag}_${st}`,
                [fx, fy, fz - 0.08 * S],
                [fx + Math.cos(ang) * (rIn + 0.03 * S), fy + Math.sin(ang) * (rIn + 0.03 * S), fz - 0.08 * S],
                0.022 * S, matMetal, { parent: chassisPivot }
            );
        }

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${tag}_pivot`, chassisPivot, [fx, fy, fz + 0.04 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'z' }
        }));
        fanPivot.add(makeMesh(`fan_hub_${tag}`, hubGeo, matFanMetal));
        for (let b = 0; b < 5; b++) {
            const blade = makeMesh(`fan_blade_${tag}_${b}`, bladeGeo, matFanMetal);
            blade.rotation.z = (b * Math.PI * 2) / 5;
            fanPivot.add(blade);
        }

        const rudderZ = fz - halfD - 0.14 * S;
        makeStrutBetween(`rudder_top_arm_${tag}`, [fx, fy + L.rFan * 0.88, fz - halfD + 0.04 * S], [fx, fy + L.rFan * 0.88, rudderZ], 0.022 * S, matMetal, { parent: chassisPivot });
        makeStrutBetween(`rudder_bot_arm_${tag}`, [fx, fy - L.rFan * 0.88, fz - halfD + 0.04 * S], [fx, fy - L.rFan * 0.88, rudderZ], 0.022 * S, matMetal, { parent: chassisPivot });

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [fx, fy, rudderZ], {
            role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderMesh = makeMesh(`rudder_vane_${tag}`, rudderGeo, matAccent);
        rudderMesh.position.set(0, 0, -0.06 * S);
        rudderPivot.add(rudderMesh);

        addSocket(`thruster_fx_${idx}`, chassisPivot, [fx, fy, fz - halfD - 0.34 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    shroudGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    rudderGeo.dispose();

    // 6. Hero Asymmetry: Port Aft Spinning Radar Mast (+X) & Starboard Exhaust / Comms Whip (-X)
    const radarMastX = L.fanCenterX + 0.36 * S;
    const radarMastZ = L.fanCenterZ + 0.58 * S;
    const radarMastBaseY = L.deckTopY + 0.42 * S;
    const radarTopY = L.bridgeRoofY + 0.48 * S;
    makeStrutBetween('radar_mast_post', [radarMastX, radarMastBaseY, radarMastZ], [radarMastX, radarTopY, radarMastZ], [0.048 * S, 0.032 * S], matMetal, { parent: chassisPivot });
    makeStrutBetween('radar_mast_brace', [radarMastX - 0.24 * S, radarMastBaseY + 0.02 * S, radarMastZ], [radarMastX, radarTopY - 0.26 * S, radarMastZ], 0.020 * S, matMetal, { parent: chassisPivot });

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [radarMastX, radarTopY + 0.04 * S, radarMastZ], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y' }
    }));
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.2, 0.09 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matAccent);
    radarPivot.add(radarBar);
    const radarPod = makeMesh('radar_hub_pod', makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.068 * S, 0.06 * S], [0, 0.07 * S]], 12), matMetal);
    radarPivot.add(radarPod);

    // Starboard (-X) Armored Exhaust Stack, Whip Antenna & Side Stowage Crate
    const exhX = -L.bridgeW * 0.5 - 0.12 * S;
    const exhZ = L.bridgeRearZ + 0.26 * S;
    const exhStack = makeMesh('starboard_exhaust_stack', makeTaperedTube([
        [exhX, L.deckTopY + 0.14 * S, exhZ],
        [exhX, L.bridgeRoofY - 0.14 * S, exhZ],
        [exhX - 0.10 * S, L.bridgeRoofY + 0.04 * S, exhZ - 0.10 * S]
    ], [0.075 * S, 0.068 * S, 0.056 * S], 12, 10), matMetal);
    chassisPivot.add(exhStack);

    makeStrutBetween('comms_whip_antenna', [-L.fanCenterX - 0.34 * S, L.deckTopY + 0.42 * S, L.fanCenterZ + 0.56 * S], [-L.fanCenterX - 0.40 * S, L.bridgeRoofY + 0.96 * S, L.fanCenterZ + 0.46 * S], [0.018 * S, 0.006 * S], matMetal, { parent: chassisPivot });

    const stowCrate = makeMesh('starboard_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.56 * S, 0.022 * S, 2, 2.5)), matAccent);
    stowCrate.position.set(-L.hullHalfW + 0.24 * S, L.deckTopY + 0.13 * S, bridgeCenterZ);
    chassisPivot.add(stowCrate);

    // 7. Four Corner Mooring Bollards & Stern Warning Beacon
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.03 * S],
        [L.rBollard, 0.04 * S], [L.rBollard, 0.14 * S],
        [L.rBollard * 1.32, 0.15 * S], [L.rBollard * 1.32, 0.18 * S], [0, 0.18 * S]
    ], 12);
    for (const [bTag, bx, bz] of [
        ['fl', L.hullHalfW - 0.16 * S, L.bayFrontZ - 0.06 * S],
        ['fr', -L.hullHalfW + 0.16 * S, L.bayFrontZ - 0.06 * S],
        ['rl', L.hullHalfW - 0.16 * S, -L.hullHalfL + 0.24 * S],
        ['rr', -L.hullHalfW + 0.16 * S, -L.hullHalfL + 0.24 * S]
    ]) {
        const bol = makeMesh(`mooring_bollard_${bTag}`, bollardGeo, matMetal);
        bol.position.set(bx, L.deckTopY - 0.01 * S, bz);
        chassisPivot.add(bol);
    }
    bollardGeo.dispose();

    const sternStrip = makeMesh('stern_status_light', makeRoundedBox(0.46 * S, 0.06 * S, 0.04 * S, 0.012 * S, 1, 2.5), matLight, false);
    sternStrip.position.set(0, L.deckTopY + 0.34 * S, -L.hullHalfL + 0.22 * S);
    chassisPivot.add(sternStrip);

    // 8. Optional Roof Elevated Autocannon Turret (hasRoofTurret Structure Knob)
    if (hasRoofTurret) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.bridgeRoofY,
            turretZ: bridgeCenterZ + 0.08 * S,
            cockpitRoofY: L.bridgeRoofY,
            frontDeckY: L.deckTopY + L.bulwarkH,
            driverSeatZ: bridgeCenterZ - 0.12 * S,
            barrelOffsetZ: 0.12 * S,
            recoilStroke: 0.10 * S
        }, { frame: matMetal, trim: matArmor, armor: matHull });

        const recW = Math.min(0.24 * S, turret.cradleInnerHalfW * 1.82);
        const receiver = markNamedPart(makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.18 * S, 0.44 * S, 0.022 * S, 2, 2.5)), matArmor));
        receiver.position.set(0, 0.02 * S, 0.04 * S);
        turret.barrelPitch.add(receiver);

        const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.11 * S, 0.10 * S, 0.16 * S, 0.016 * S, 2, 2.5), matMetal);
        opticPod.position.set(-recW * 0.5 - 0.05 * S, 0.04 * S, 0.06 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.06 * S, 0.05 * S, 0.025 * S, 0.008 * S, 1, 2.4), matLight, false);
        opticLens.position.set(-recW * 0.5 - 0.05 * S, 0.04 * S, 0.145 * S);
        turret.barrelPitch.add(opticPod, opticLens);

        const rDrum = 0.095 * S;
        const drumGeo = makeLatheProfile([[0, 0], [rDrum, 0], [rDrum, 0.14 * S], [0, 0.14 * S]], 14);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matAccent);
        ammoDrum.position.set(recW * 0.5 - 0.01 * S, 0.0, 0.02 * S);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelLen = 0.72 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, barrelLen * 0.85],
            [0.042 * S, barrelLen * 0.87], [0.042 * S, barrelLen], [0, barrelLen]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh('turret_autocannon_barrel', barrelGeo, matMetal));
        barrel.position.set(0, 0.02 * S, 0.22 * S);
        turret.recoilPivot.add(barrel);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.22 * S + barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // 9. Analytical Colliders (3 Primitives)
    addAutoCollider(chassisPivot, { name: 'col_hovercraft_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_bridge_superstructure',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deckTopY + L.bridgeH * 0.5, bridgeCenterZ],
        halfExtents: [L.bridgeW * 0.5, L.bridgeH * 0.5, bridgeLen * 0.5],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_bow_ramp',
        type: 'box',
        parentNode: rampHost,
        center: [0, L.rampH * 0.5, 0],
        halfExtents: [L.rampW * 0.5, L.rampH * 0.5, 0.08 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.skirtH.toFixed(4)),
            wheelbase: Number((L.hullLen * 0.62).toFixed(4)),
            fanRadius: Number(L.rFan.toFixed(4)),
            skirtHeight: Number(L.skirtH.toFixed(4))
        }
    });
}