// Asset: mirage_stealth_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Faceted low-observable main battle tank with shrouded caterpillar tracks,
// optical-prism cloak array, slewing stealth turret, and recoiling rail cannon.

export const meta = {
    id: 'mirage_stealth_tank',
    name: 'Mirage Stealth Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'optical_stealth'],
    sceneTags: ['vehicle', 'tank', 'stealth', 'military', 'tracked', 'heavy_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_stealth', options: ['obsidian_stealth', 'desert_mirage', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasCloakArray: { type: 'boolean', group: 'structure', default: true },
        barrelElevation: { type: 'number', group: 'state', default: 0.0, min: -0.1, max: 0.4, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Mirage', values: { colorway: 'obsidian_stealth', accentColor: '', hullLength: 4.6, hasCloakArray: true, barrelElevation: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Hull', values: { colorway: 'desert_mirage', accentColor: '', hullLength: 4.0, hasCloakArray: false, barrelElevation: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Siege Mirage', values: { colorway: 'obsidian_stealth', accentColor: '', hullLength: 5.2, hasCloakArray: true, barrelElevation: 0.2, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Cloak Active', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', hullLength: 4.9, hasCloakArray: true, barrelElevation: 0.1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Striker', values: { colorway: 'arctic_ghost', accentColor: '#FF9E2C', hullLength: 4.3, hasCloakArray: false, barrelElevation: 0.15, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_drone_carrier', 'stealth_recon_buggy', 'mobile_radar_truck', 'field_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_stealth', 'desert_mirage', 'arctic_ghost'], 'obsidian_stealth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 5.2, 4.6);
    const hasCloakArray = options.hasCloakArray !== undefined ? Boolean(options.hasCloakArray) : true;
    const barrelElevation = clamp(options.barrelElevation, -0.1, 0.4, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasCloakArray, barrelElevation, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_stealth: { armor: '#353C46', armorAlt: '#292F38', trim: '#1E2229', metal: '#7D8794', accent: '#00E5FF', decal: '#9FB3C8' },
        desert_mirage: { armor: '#A89474', armorAlt: '#8B795E', trim: '#3B352D', metal: '#7E7668', accent: '#FF9E2C', decal: '#EFE3CE' },
        arctic_ghost: { armor: '#CBD5DF', armorAlt: '#9AA7B5', trim: '#2E353F', metal: '#8894A2', accent: '#00E5FF', decal: '#252C36' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_stealth;
    const cloakHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullInnerW: 1.46 * S,
        hullTotalW: 2.38 * S,
        hullBottomY: 0.30 * S,
        hullDeckY: 1.02 * S,
        rWheel: 0.27 * S,
        trackCenterY: 0.33 * S,
        trackX: 0.94 * S,
        trackBeltW: 0.42 * S,
        trackBeltThick: 0.052 * S,
        trackFrontZ: (hullLength * 0.5 - 0.52) * S,
        trackRearZ: -(hullLength * 0.5 - 0.48) * S,
        turretZ: -0.10 * S,
        turretH: 0.54 * S,
        turretHalfW: 0.84 * S,
        trunnionRelY: 0.27 * S,
        trunnionRelZ: 0.64 * S,
        barrelLen: 2.48 * S,
        rBarrel: 0.068 * S,
        hasCloakArray
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.16, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', {
        color: pal.armorAlt, roughness: 0.52, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matTrack = makeMat('mat_tank_track', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matPad = makeMat('mat_tank_pad', 'metal_hardware', {
        color: '#3B424C', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#C79B4B', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: '#7AC7E8', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.60, side: THREE.FrontSide, depthWrite: false
    });
    const matCloak = makeMat('mat_tank_cloak', 'emissive_core', {
        color: cloakHex, roughness: 0.14, metalness: 0.08,
        emissive: cloakHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: cloakHex, dayEmissiveIntensity: 0.32,
        nightEmissive: cloakHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTail = makeMat('mat_tank_tail', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const decalCheek = makeCanvasDecal('mat_tank_decal_cheek', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.72);
        ctx.lineTo(106, h * 0.28);
        ctx.lineTo(166, h * 0.72);
        ctx.stroke();
        ctx.lineWidth = 6;
        ctx.strokeRect(204, h * 0.26, 260, h * 0.48);
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-07', 334, h * 0.52, 232);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_stealth;
        const cx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_metal) matByName.mat_tank_metal.color.set(p.metal);
        if (matByName.mat_tank_cloak) {
            matByName.mat_tank_cloak.color.set(cx);
            setDayEmissive(matByName.mat_tank_cloak, cx, 0.32);
            setNightEmissive(matByName.mat_tank_cloak, cx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Faceted low-observable main hull (extruded along X: u -> +Z, v -> +Y)
    const hullProfile2D = [
        [-L.hullHalfL + 0.14 * S, L.hullBottomY + 0.08 * S],
        [-L.hullHalfL + 0.52 * S, L.hullBottomY],
        [L.hullHalfL - 0.62 * S, L.hullBottomY],
        [L.hullHalfL, L.hullBottomY + 0.32 * S],
        [L.hullHalfL - 0.14 * S, L.hullDeckY - 0.16 * S],
        [L.hullHalfL - 0.96 * S, L.hullDeckY],
        [-L.hullHalfL + 0.42 * S, L.hullDeckY],
        [-L.hullHalfL, L.hullDeckY - 0.14 * S]
    ];
    const mainHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile2D, L.hullInnerW, 0.03 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const mainHull = markNamedPart(makeMesh('tank_main_hull', mainHullGeo, matArmor));
    chassisPivot.add(mainHull);

    // Sloped front glacis composite appliqué & lower nose ram plate
    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullInnerW * 0.88, 0.075 * S, 0.88 * S, 0.018 * S, 2, 2.5)), matArmorAlt);
    glacisPlate.position.set(0, L.hullDeckY - 0.11 * S, L.hullHalfL - 0.56 * S);
    glacisPlate.rotation.x = 0.21;
    const noseSkid = makeMesh('front_nose_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.hullInnerW * 0.84, 0.12 * S, 0.42 * S, 0.02 * S, 2, 2.5)), matTrim);
    noseSkid.position.set(0, L.hullBottomY + 0.16 * S, L.hullHalfL - 0.28 * S);
    noseSkid.rotation.x = -0.52;
    chassisPivot.add(glacisPlate, noseSkid);

    // Recessed driver periscope hood + twin armored slit headlights + tow shackles
    const periscopeHood = makeMesh('driver_periscope_hood', makeRecessedPanel(0.42 * S, 0.11 * S, 0.24 * S, 0.025 * S, 0.05 * S, 0.008 * S), matTrim);
    periscopeHood.position.set(0, L.hullDeckY + 0.03 * S, L.hullHalfL - 1.06 * S);
    const periscopeGlass = makeMesh('driver_periscope_glass', makeRoundedBox(0.32 * S, 0.055 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    periscopeGlass.position.set(0, L.hullDeckY + 0.03 * S, L.hullHalfL - 0.96 * S);
    chassisPivot.add(periscopeHood, periscopeGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.085 * S, 0.09 * S, 0.018 * S, 0.038 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, L.hullDeckY - 0.26 * S, L.hullHalfL - 0.10 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.6), matCloak, false);
        hlLens.position.set(sgn * 0.78 * S, L.hullDeckY - 0.26 * S, L.hullHalfL - 0.068 * S);
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.16 * S, 0.018 * S, 2, 2.5), matMetal);
        shackle.position.set(sgn * 0.44 * S, L.hullBottomY + 0.25 * S, L.hullHalfL - 0.06 * S);
        chassisPivot.add(hlBezel, hlLens, shackle);
    }

    // Rear engine deck louvers, heat-suppressed exhausts, taillights, stowage crate & asymmetric tow reel
    const engineDeck = makeMesh('rear_engine_louvers', makeRecessedPanel(L.hullInnerW * 0.80, 0.07 * S, 0.92 * S, 0.035 * S, 0.04 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    engineDeck.position.set(0, L.hullDeckY - 0.005 * S, -L.hullHalfL + 0.76 * S);
    chassisPivot.add(engineDeck);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`engine_slat_${i}`, makeRoundedBox(L.hullInnerW * 0.70, 0.024 * S, 0.12 * S, 0.006 * S, 1, 2.6), matArmorAlt);
        slat.position.set(0, L.hullDeckY + 0.004 * S, -L.hullHalfL + 0.46 * S + i * 0.19 * S);
        slat.rotation.x = -0.18;
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaust = makeMesh(`rear_exhaust_shroud_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.12 * S, 0.024 * S, 0.055 * S, 0.008 * S), matTrim);
        exhaust.rotation.y = Math.PI;
        exhaust.position.set(sgn * 0.42 * S, L.hullDeckY - 0.22 * S, -L.hullHalfL + 0.02 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.075 * S, 0.07 * S, 0.016 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.86 * S, L.hullDeckY - 0.18 * S, -L.hullHalfL + 0.12 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTail, false);
        tlLens.position.set(sgn * 0.86 * S, L.hullDeckY - 0.18 * S, -L.hullHalfL + 0.088 * S);
        chassisPivot.add(exhaust, tlBezel, tlLens);
    }

    const rearCrate = makeMesh('rear_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matArmorAlt);
    rearCrate.position.set(-0.24 * S, L.hullDeckY - 0.46 * S, -L.hullHalfL - 0.04 * S);
    const reelGeo = makeLatheProfile([
        [0, -0.07 * S], [0.11 * S, -0.07 * S], [0.11 * S, -0.045 * S], [0.065 * S, -0.045 * S],
        [0.065 * S, 0.045 * S], [0.11 * S, 0.045 * S], [0.11 * S, 0.07 * S], [0, 0.07 * S]
    ], 12);
    reelGeo.rotateX(Math.PI * 0.5);
    const towReel = makeMesh('rear_tow_reel', reelGeo, matBrass);
    towReel.position.set(0.32 * S, L.hullDeckY - 0.46 * S, -L.hullHalfL - 0.05 * S);
    chassisPivot.add(rearCrate, towReel);
    reelGeo.dispose();

    // Caterpillar tracks, drive/idler wheel pivots, road wheels, torsion axles & faceted stealth side skirts
    const wheelHubGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.44], [L.rWheel * 0.88, -L.trackBeltW * 0.44], [L.rWheel * 0.96, -L.trackBeltW * 0.34],
        [L.rWheel * 0.96, L.trackBeltW * 0.34], [L.rWheel * 0.88, L.trackBeltW * 0.44], [0, L.trackBeltW * 0.44]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    const sprocketCapGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rWheel * 0.54, -0.04 * S], [L.rWheel * 0.46, 0.04 * S], [0, 0.04 * S]
    ], 10);
    sprocketCapGeo.rotateZ(Math.PI * 0.5);

    const skirtProfile2D = [
        [-L.hullHalfL + 0.08 * S, L.trackCenterY + 0.04 * S],
        [-L.hullHalfL + 0.36 * S, L.trackCenterY - 0.04 * S],
        [L.hullHalfL - 0.36 * S, L.trackCenterY - 0.04 * S],
        [L.hullHalfL - 0.06 * S, L.trackCenterY + 0.14 * S],
        [L.hullHalfL - 0.20 * S, L.hullDeckY - 0.08 * S],
        [-L.hullHalfL + 0.22 * S, L.hullDeckY - 0.06 * S]
    ];
    const sideSkirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtProfile2D, 0.085 * S, 0.018 * S, {
        axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rWheel, L.trackBeltW, L.trackBeltThick,
            12, matTrack, matPad
        );
        trackAsm.position.x = sgn * L.trackX;

        // Rotating front drive sprocket & rear idler wheel pivots
        for (const [axleTag, zPos] of [['f', L.trackFrontZ], ['r', L.trackRearZ]]) {
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            const drum = makeMesh(`wheel_drum_${axleTag}${side}`, wheelHubGeo, matPad);
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, sprocketCapGeo, matTrack);
            cap.position.x = sgn * (L.trackBeltW * 0.44);
            wPivot.add(drum, cap);
            makeStrutBetween(`torsion_axle_${axleTag}${side}`, [sgn * (L.hullInnerW * 0.44), L.trackCenterY + 0.05 * S, zPos], [sgn * (L.trackX - L.trackBeltW * 0.32), L.trackCenterY, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        }

        // 3 intermediate road wheels inside the caterpillar track loop
        for (let i = 0; i < 3; i++) {
            const u = (i + 1) / 4;
            const zMid = L.trackRearZ + (L.trackFrontZ - L.trackRearZ) * u;
            const rw = makeMesh(`road_wheel_${side}_${i}`, wheelHubGeo, matTrack);
            rw.position.set(sgn * L.trackX, L.trackCenterY - 0.01 * S, zMid);
            rw.scale.set(0.88, 0.86, 0.86);
            chassisPivot.add(rw);
        }

        // Upper track sponson & angled radar-deflecting side skirt
        const sponson = makeMesh(`track_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, L.hullLen * 0.88, 0.02 * S, 2, 2.5)), matArmorAlt);
        sponson.position.set(sgn * (L.trackX - 0.04 * S), L.hullDeckY - 0.12 * S, 0);
        const skirt = markNamedPart(makeMesh(`side_skirt_${side}`, sideSkirtGeo, matArmor));
        skirt.position.set(sgn * (L.trackX + L.trackBeltW * 0.5 + 0.065 * S), 0, 0);
        chassisPivot.add(sponson, skirt);

        if (L.hasCloakArray) {
            for (let k = 0; k < 3; k++) {
                const finZ = -0.95 * S + k * 0.92 * S;
                const fin = makeMesh(`cloak_skirt_fin_${side}_${k}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.24 * S, 0.62 * S, 0.01 * S, 1, 2.6)), matArmorAlt);
                fin.position.set(sgn * (L.trackX + L.trackBeltW * 0.5 + 0.115 * S), L.trackCenterY + 0.24 * S, finZ);
                fin.rotation.z = sgn * -0.14;
                const strip = makeMesh(`cloak_skirt_strip_${side}_${k}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.44 * S, 0.005 * S, 1, 2.6), matCloak, false);
                strip.position.set(sgn * (L.trackX + L.trackBeltW * 0.5 + 0.142 * S), L.trackCenterY + 0.24 * S, finZ);
                chassisPivot.add(fin, strip);
            }
        }
    }
    wheelHubGeo.dispose();
    sprocketCapGeo.dispose();
    sideSkirtGeo.dispose();

    // Slewing faceted stealth turret
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.hullDeckY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const slewCollarGeo = makeLatheProfile([
        [0, -0.03 * S], [0.64 * S, -0.03 * S], [0.66 * S, 0.02 * S], [0.62 * S, 0.07 * S], [0, 0.07 * S]
    ], 18);
    const slewCollar = makeMesh('turret_slew_collar', slewCollarGeo, matTrim);
    turretPivot.add(slewCollar);
    slewCollarGeo.dispose();

    // Compound 3D faceted stealth turret carapace via makeLoftSurface along +Z
    const sTurretProfile = [
        [-0.74, 0.0], [-1.0, 0.34], [-0.62, 1.0], [0.62, 1.0], [1.0, 0.34], [0.74, 0.0]
    ];
    const turretLoftGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0.03 * S, -1.04 * S], [0, 0.03 * S, -0.44 * S], [0, 0.03 * S, 0.36 * S], [0, 0.03 * S, 0.92 * S]],
        [
            { t: 0.0, profile: sTurretProfile, scaleX: L.turretHalfW * 0.72, scaleY: L.turretH * 0.78 },
            { t: 0.30, profile: sTurretProfile, scaleX: L.turretHalfW, scaleY: L.turretH },
            { t: 0.72, profile: sTurretProfile, scaleX: L.turretHalfW * 0.92, scaleY: L.turretH * 0.92 },
            { t: 1.0, profile: sTurretProfile, scaleX: L.turretHalfW * 0.44, scaleY: L.turretH * 0.62 }
        ],
        { tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const turretShell = markNamedPart(makeMesh('turret_stealth_shell', turretLoftGeo, matArmor));
    turretPivot.add(turretShell);

    // Side reactive cheek plates (host for 512px tactical stencil decals) + rear bustle rack
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheek = makeMesh(`turret_cheek_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 0.92 * S, 0.015 * S, 2, 2.5)), matArmorAlt);
        cheek.position.set(sgn * (L.turretHalfW * 0.88), L.turretH * 0.48, -0.06 * S);
        turretPivot.add(cheek);
        mountSurfaceDecal(`turret_stencil_${side}`, cheek, decalCheek, [0.58 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretPivot
        });
    }

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(0.92 * S, 0.22 * S, 0.26 * S, 0.03 * S, 0.06 * S, 0.008 * S), matTrim);
    bustleRack.rotation.y = Math.PI;
    bustleRack.position.set(0, L.turretH * 0.46, -1.06 * S);
    const cmdHatch = makeMesh('commander_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.075 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matArmorAlt);
    cmdHatch.position.set(0.24 * S, L.turretH + 0.04 * S, -0.18 * S);
    turretPivot.add(bustleRack, cmdHatch);

    // Asymmetric commander CITV thermal optics pod (autonomous rotating sensor_yaw pivot)
    const opticsPivot = markNamedPart(mountPivotAtLocal('optics_pivot', turretPivot, [-0.36 * S, L.turretH + 0.02 * S, -0.26 * S], {
        role: 'sensor_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const opticsBase = makeMesh('optics_pod_base', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 2, 2.5), matTrim);
    opticsBase.position.set(0, 0.04 * S, 0);
    const opticsHead = makeMesh('optics_pod_head', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.28 * S, 0.025 * S, 2, 2.5)), matArmorAlt);
    opticsHead.position.set(0, 0.17 * S, 0);
    const opticsGlass = makeMesh('optics_pod_glass', makeRoundedBox(0.18 * S, 0.11 * S, 0.03 * S, 0.008 * S, 1, 2.6), matOptic, false);
    opticsGlass.position.set(0, 0.17 * S, 0.138 * S);
    const opticsLaser = makeMesh('optics_pod_laser', makeRoundedBox(0.045 * S, 0.045 * S, 0.024 * S, 0.008 * S, 1, 2.6), matCloak, false);
    opticsLaser.position.set(-0.05 * S, 0.17 * S, 0.145 * S);
    opticsPivot.add(opticsBase, opticsHead, opticsGlass, opticsLaser);

    // Asymmetric right-rear stealth blade antenna & left-front 3-tube smoke grenade launcher
    const mastBlade = makeMesh('stealth_comms_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.62 * S, 0.14 * S, 0.008 * S, 1, 2.6)), matTrim);
    mastBlade.position.set(0.52 * S, L.turretH + 0.28 * S, -0.74 * S);
    mastBlade.rotation.x = -0.22;
    const mastTip = makeMesh('stealth_mast_beacon', makeRoundedBox(0.042 * S, 0.06 * S, 0.05 * S, 0.008 * S, 1, 2.6), matCloak, false);
    mastTip.position.set(0.52 * S, L.turretH + 0.58 * S, -0.81 * S);
    turretPivot.add(mastBlade, mastTip);

    const smokeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.19 * S], [0.028 * S, 0.19 * S], [0, 0.16 * S]], 8);
    smokeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const tube = makeMesh(`smoke_launcher_${i}`, smokeGeo, matMetal);
        tube.position.set(-L.turretHalfW * 0.72 - i * 0.02 * S, L.turretH * 0.68 + i * 0.03 * S, 0.44 * S - i * 0.08 * S);
        tube.rotation.set(-0.42, -0.35 - i * 0.12, 0);
        turretPivot.add(tube);
    }
    smokeGeo.dispose();

    // Signature Mirage Optical-Prism Cloak Array (toggled by hasCloakArray)
    if (L.hasCloakArray) {
        const prismHousing = makeMesh('mirage_prism_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.14 * S, 0.44 * S, 0.024 * S, 2, 2.5)), matTrim);
        prismHousing.position.set(0, L.turretH + 0.08 * S, -0.64 * S);
        turretPivot.add(prismHousing);

        for (let i = -1; i <= 1; i++) {
            const emitterFrame = makeMesh(`mirage_emitter_frame_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.26 * S, 0.015 * S, 2, 2.5)), matMetal);
            emitterFrame.position.set(i * 0.18 * S, L.turretH + 0.18 * S, -0.64 * S);
            emitterFrame.rotation.x = 0.16;
            const emitterCore = makeMesh(`mirage_emitter_core_${i + 1}`, makeRoundedBox(0.068 * S, 0.14 * S, 0.08 * S, 0.01 * S, 1, 2.6), matCloak, false);
            emitterCore.position.set(i * 0.18 * S, L.turretH + 0.19 * S, -0.52 * S);
            emitterCore.rotation.x = 0.16;
            const emitterLens = makeMesh(`mirage_emitter_lens_${i + 1}`, makeRoundedBox(0.092 * S, 0.17 * S, 0.035 * S, 0.008 * S, 1, 2.6), matOptic, false);
            emitterLens.position.set(i * 0.18 * S, L.turretH + 0.19 * S, -0.49 * S);
            emitterLens.rotation.x = 0.16;
            turretPivot.add(emitterFrame, emitterCore, emitterLens);
        }
    }

    // Gun mantlet, barrel_pitch_pivot (zeroed rest pose), preview elevation offset, and prismatic recoil_pivot
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.trunnionRelY, L.trunnionRelZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));
    const barrelElevOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_elev_offset', { rot: [-barrelElevation, 0, 0] });

    const mantlet = makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matArmorAlt);
    mantlet.position.set(0, 0, 0.08 * S);
    const coaxBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.42 * S], [0.016 * S, 0.42 * S], [0, 0.40 * S]], 8);
    coaxBarrelGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coaxial_mg_barrel', coaxBarrelGeo, matTrim);
    coaxBarrel.position.set(0.20 * S, 0.03 * S, 0.18 * S);
    barrelElevOffset.add(mantlet, coaxBarrel);
    coaxBarrelGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelElevOffset, [0, 0, 0.16 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.28 * S, 0] }
    }));

    // Faceted stealth thermal shroud + inner rail cannon barrel + polygonal muzzle brake
    const sShroudHex = [
        [-0.78, -0.62], [-1.0, 0.0], [-0.72, 0.85], [0.72, 0.85], [1.0, 0.0], [0.78, -0.62]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, 0], [0, 0, L.barrelLen * 0.58], [0, 0, L.barrelLen * 0.84]],
        [
            { t: 0.0, profile: sShroudHex, scaleX: 0.15 * S, scaleY: 0.13 * S },
            { t: 0.68, profile: sShroudHex, scaleX: 0.125 * S, scaleY: 0.105 * S },
            { t: 1.0, profile: sShroudHex, scaleX: 0.095 * S, scaleY: 0.085 * S }
        ],
        { tubularSeg: 8, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    ));
    const barrelShroud = markNamedPart(makeMesh('cannon_thermal_shroud', shroudGeo, matArmor));
    recoilPivot.add(barrelShroud);

    const innerBarrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel, L.barrelLen * 0.92], [L.rBarrel * 0.88, L.barrelLen], [0, L.barrelLen * 0.98]
    ], 12);
    innerBarrelGeo.rotateX(Math.PI * 0.5);
    const innerBarrel = makeMesh('cannon_inner_barrel', innerBarrelGeo, matMetal);
    recoilPivot.add(innerBarrel);
    innerBarrelGeo.dispose();

    const evacuator = makeMesh('cannon_bore_evacuator', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, 0.44 * S, 0.028 * S, 2, 2.5)), matArmorAlt);
    evacuator.position.set(0, 0.005 * S, L.barrelLen * 0.46);
    const muzzleBrake = makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.17 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.12 * S);
    recoilPivot.add(evacuator, muzzleBrake);

    if (L.hasCloakArray) {
        const railGlow = makeMesh('cannon_rail_emissive', makeRoundedBox(0.032 * S, 0.022 * S, L.barrelLen * 0.62, 0.005 * S, 1, 2.6), matCloak, false);
        railGlow.position.set(0, 0.102 * S, L.barrelLen * 0.38);
        recoilPivot.add(railGlow);
    }

    // Standard & role-driven sockets + analytical colliders
    addSocket('driver_seat', chassisPivot, [0, L.hullBottomY + 0.34 * S, L.hullHalfL - 1.32 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.34 * S, L.turretH + 0.09 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(recoilPivot, { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}