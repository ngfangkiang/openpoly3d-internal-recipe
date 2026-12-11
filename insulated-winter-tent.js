// Asset: insulated_winter_tent | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi 4-season insulated expedition tent on packed-snow diorama plinth with external pole arches, recessed storm vestibule, frost windows, guy lines, and toggleable stove chimney + camp gear.
export const meta = {
    id: 'insulated_winter_tent',
    name: 'Insulated Winter Tent',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'winter', 'arctic', 'shelter', 'expedition', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_orange', options: ['expedition_orange', 'glacier_teal', 'polar_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 3.0, min: 2.5, max: 3.6, step: 0.25 },
        hasStoveAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Orange Base', values: { colorway: 'expedition_orange', accentColor: '', tentWidth: 3.0, hasStoveAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Bivouac', values: { colorway: 'expedition_orange', accentColor: '', tentWidth: 2.5, hasStoveAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Glacier Command Tent', values: { colorway: 'glacier_teal', accentColor: '', tentWidth: 3.6, hasStoveAndGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Polar Night Camp', values: { colorway: 'polar_crimson', accentColor: '#FF9E2C', tentWidth: 3.25, hasStoveAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Shelter', values: { colorway: 'glacier_teal', accentColor: '#00E5FF', tentWidth: 3.25, hasStoveAndGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_research_beacon', 'polar_sled_cargo', 'insulated_camp_stove', 'frost_pine_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_orange', 'glacier_teal', 'polar_crimson'], 'expedition_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 2.5, 3.6, 3.0);
    const hasStoveAndGear = options.hasStoveAndGear !== undefined ? Boolean(options.hasStoveAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasStoveAndGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expedition_orange: { shell: '#E26A2C', trim: '#2E3A47', accent: '#F2B830', glow: '#FF9E2C', metal: '#B8C4D0' },
        glacier_teal: { shell: '#2B7D8C', trim: '#273545', accent: '#FF9B3D', glow: '#FFB84D', metal: '#C2CDD8' },
        polar_crimson: { shell: '#C23B46', trim: '#2A303B', accent: '#F0C04A', glow: '#FF9E2C', metal: '#B6C1CC' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_orange;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.55) * S,
        plinthD: 4.55 * S,
        iceRimH: 0.11 * S,
        snowPlinthH: 0.18 * S,
        plinthTopY: 0.27 * S,
        tentW: tentWidth * S,
        tentH: 2.08 * S,
        tentD: 3.15 * S,
        vestD: 0.62 * S,
        vestW: Math.min(tentWidth * 0.56, 1.72) * S,
        vestH: 1.56 * S,
        rPole: 0.044 * S,
        rFlue: 0.088 * S,
        rLog: 0.068 * S
    });

    const matSnow = makeMat('mat_tent_snow', 'stone_mineral', { color: '#EEF5FB', roughness: 0.90, metalness: 0.01 });
    const matIce = makeMat('mat_tent_ice', 'stone_mineral', { color: '#B7D5EA', roughness: 0.52, metalness: 0.04 });
    const matShell = makeMat('mat_tent_shell', 'cloth_accent', {
        color: pal.shell, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_tent_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_tent_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02 });
    const matBirch = makeMat('mat_tent_birch', 'wood_natural', { color: '#D8CDBB', roughness: 0.82, metalness: 0.01, microKind: 'bark' });
    const matRope = makeMat('mat_tent_rope', 'cloth_accent', { color: '#E8DEC8', roughness: 0.84, metalness: 0.01 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
        const acc = rHex(applied.accentColor, p.accent);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_shell) matByName.mat_tent_shell.color.set(p.shell);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_accent) matByName.mat_tent_accent.color.set(acc);
        if (matByName.mat_tent_metal) matByName.mat_tent_metal.color.set(p.metal);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(glw);
            setDayEmissive(matByName.mat_tent_glow, glw, 0.24);
            setNightEmissive(matByName.mat_tent_glow, glw, 1.55);
        }
    });

    // 1. Stepped Ice & Packed-Snow Plinth + Waterproof Groundsheet
    const iceRim = makeMesh('tent_ice_rim', makeRoundedBox(L.plinthW + 0.12 * S, L.iceRimH, L.plinthD + 0.12 * S, 0.06 * S, 2, 2.35), matIce);
    iceRim.position.set(0, L.iceRimH * 0.5, 0);
    animGroup.add(iceRim);

    const snowPlinth = markNamedPart(makeMesh('tent_snow_plinth', makeRoundedBox(L.plinthW, L.snowPlinthH, L.plinthD, 0.09 * S, 2, 2.3), matSnow));
    snowPlinth.position.set(0, L.iceRimH - 0.02 * S + L.snowPlinthH * 0.5, 0);
    animGroup.add(snowPlinth);

    const groundsheet = markNamedPart(makeMesh('tent_groundsheet', makeRoundedBox(L.tentW + 0.24 * S, 0.08 * S, L.tentD + 0.24 * S, 0.03 * S, 2, 2.45), matTrim));
    groundsheet.position.set(0, L.plinthTopY + 0.02 * S, -0.06 * S);
    animGroup.add(groundsheet);

    const tentBaseY = L.plinthTopY + 0.03 * S;
    const tentCenterZ = -0.06 * S;

    // 2. Primary Quilted Insulated Tent Body (Domed-Pentagon Arch Loft)
    const archProfile = [
        [-0.50, 0.0],
        [-0.52, 0.22],
        [-0.45, 0.56],
        [-0.27, 0.85],
        [-0.08, 0.985],
        [0.08, 0.985],
        [0.27, 0.85],
        [0.45, 0.56],
        [0.52, 0.22],
        [0.50, 0.0]
    ];
    const loftPath = [
        [0, tentBaseY, tentCenterZ - L.tentD * 0.5],
        [0, tentBaseY, tentCenterZ - L.tentD * 0.25],
        [0, tentBaseY, tentCenterZ],
        [0, tentBaseY, tentCenterZ + L.tentD * 0.25],
        [0, tentBaseY, tentCenterZ + L.tentD * 0.5]
    ];
    const loftStations = [
        { t: 0.0, profile: archProfile, scaleX: L.tentW * 0.95, scaleY: L.tentH * 0.96 },
        { t: 0.22, profile: archProfile, scaleX: L.tentW * 1.02, scaleY: L.tentH * 1.01 },
        { t: 0.50, profile: archProfile, scaleX: L.tentW * 1.04, scaleY: L.tentH * 1.02 },
        { t: 0.78, profile: archProfile, scaleX: L.tentW * 1.02, scaleY: L.tentH * 1.01 },
        { t: 1.0, profile: archProfile, scaleX: L.tentW * 0.95, scaleY: L.tentH * 0.96 }
    ];
    const tentBody = markNamedPart(makeMesh(
        'tent_insulated_shell',
        makeLoftSurface(loftPath, loftStations, { tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }),
        matShell
    ));
    animGroup.add(tentBody);

    // 3. External Exoskeleton Aluminum Pole Arches, Ridge Spine & Grommet Boots
    const poleZOffsets = [-L.tentD * 0.38, 0, L.tentD * 0.38];
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    for (const [idx, pz] of poleZOffsets.entries()) {
        const swell = idx === 1 ? 1.045 : 1.015;
        const archPts = archProfile.map(([px, py]) => [
            px * L.tentW * swell + (px >= 0 ? 0.025 * S : -0.025 * S),
            tentBaseY + py * L.tentH * (idx === 1 ? 1.025 : 1.005) + (py > 0.1 ? 0.024 * S : 0),
            tentCenterZ + pz
        ]);
        const poleMesh = markNamedPart(makeMesh(
            `tent_pole_arch_${idx + 1}`,
            makeTaperedTube(archPts, L.rPole, 18, 8, { profile: 'round' }),
            idx === 1 ? matAccent : matMetal
        ));
        animGroup.add(poleMesh);

        const hub = makeMesh(`tent_ridge_hub_${idx + 1}`, hubGeo, matDarkIron);
        hub.position.set(0, tentBaseY + L.tentH * (idx === 1 ? 1.02 : 1.00) + 0.03 * S, tentCenterZ + pz);
        animGroup.add(hub);

        for (const sgn of [-1, 1]) {
            const boot = makeMesh(`tent_pole_boot_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, bootGeo, matDarkIron);
            boot.position.set(sgn * (L.tentW * 0.5 * swell + 0.03 * S), tentBaseY + 0.05 * S, tentCenterZ + pz);
            animGroup.add(boot);
        }
    }
    bootGeo.dispose();
    hubGeo.dispose();

    const ridgeSpine = makeMesh(
        'tent_ridge_pole',
        makeTaperedTube([
            [0, tentBaseY + L.tentH * 0.99, tentCenterZ - L.tentD * 0.47],
            [0, tentBaseY + L.tentH * 1.03, tentCenterZ],
            [0, tentBaseY + L.tentH * 0.99, tentCenterZ + L.tentD * 0.47]
        ], L.rPole * 0.92, 10, 8),
        matMetal
    );
    animGroup.add(ridgeSpine);

    // 4. Waterproof Snow Skirts, Wind-Drifted Snow Cap & Anchor Snow Mounds
    for (const sgn of [-1, 1]) {
        const skirt = makeMesh(`tent_snow_skirt_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.28 * S, 0.08 * S, L.tentD + 0.12 * S, 0.025 * S, 1, 2.4), matTrim);
        skirt.position.set(sgn * (L.tentW * 0.51 + 0.08 * S), tentBaseY + 0.02 * S, tentCenterZ);
        skirt.rotation.z = -sgn * 0.28;
        animGroup.add(skirt);
    }
    const backSkirt = makeMesh('tent_snow_skirt_back', makeRoundedBox(L.tentW + 0.14 * S, 0.08 * S, 0.28 * S, 0.025 * S, 1, 2.4), matTrim);
    backSkirt.position.set(0, tentBaseY + 0.02 * S, tentCenterZ - L.tentD * 0.5 - 0.08 * S);
    backSkirt.rotation.x = -0.28;
    animGroup.add(backSkirt);

    const roofSnowCap = markNamedPart(makeMesh(
        'tent_roof_snow_cap',
        makeSmoothBlob(0.55 * S, { wSeg: 12, hSeg: 9, amp: 0.09, freq: 2.2, scaleX: (L.tentW * 0.56) / (0.55 * S), scaleY: 0.24, scaleZ: (L.tentD * 0.78) / (0.55 * S) }),
        matSnow
    ));
    roofSnowCap.position.set(0.06 * S, tentBaseY + L.tentH * 0.97, tentCenterZ - 0.05 * S);
    roofSnowCap.rotation.z = -0.05;
    animGroup.add(roofSnowCap);

    const driftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.45 });
    const driftCoords = [
        [L.tentW * 0.53 + 0.10 * S, tentCenterZ - 0.85 * S],
        [L.tentW * 0.53 + 0.12 * S, tentCenterZ + 0.72 * S],
        [-(L.tentW * 0.53 + 0.12 * S), tentCenterZ - 0.78 * S],
        [-(L.tentW * 0.53 + 0.10 * S), tentCenterZ + 0.78 * S]
    ];
    for (const [di, [dx, dz]] of driftCoords.entries()) {
        const drift = makeMesh(`tent_snow_drift_${di + 1}`, driftGeo, matSnow);
        drift.position.set(dx, L.plinthTopY + 0.07 * S, dz);
        drift.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    // 5. Front Storm Vestibule Hood, Recessed Thermal Doorway, Rolled Flap & Wooden Duckboard
    const frontWallZ = tentCenterZ + L.tentD * 0.5;
    const vestArchPts = [
        [-L.vestW * 0.5, 0],
        [-L.vestW * 0.52, L.vestH * 0.55],
        [-L.vestW * 0.34, L.vestH * 0.88],
        [0, L.vestH],
        [L.vestW * 0.34, L.vestH * 0.88],
        [L.vestW * 0.52, L.vestH * 0.55],
        [L.vestW * 0.5, 0]
    ];
    const vestHood = markNamedPart(makeMesh(
        'tent_vestibule_hood',
        makeBeveledExtrude(vestArchPts, L.vestD + 0.12 * S, 0.045 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 }),
        matTrim
    ));
    vestHood.position.set(0, tentBaseY - 0.01 * S, frontWallZ + L.vestD * 0.42);
    animGroup.add(vestHood);

    const vestRim = makeMesh(
        'tent_vestibule_rim',
        makeTaperedTube(vestArchPts.map(([vx, vy]) => [vx, tentBaseY + vy, frontWallZ + L.vestD * 0.94]), 0.038 * S, 16, 8),
        matAccent
    );
    animGroup.add(vestRim);

    const doorW = L.vestW * 0.76;
    const doorH = L.vestH * 0.82;
    const doorZ = frontWallZ + L.vestD * 0.94;
    const doorFrame = markNamedPart(makeMesh(
        'tent_door_recess',
        makeRecessedPanel(doorW, doorH, 0.20 * S, 0.09 * S, 0.14 * S, 0.02 * S),
        matTrim
    ));
    doorFrame.position.set(0, tentBaseY + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorGlow = makeMesh('tent_door_inner_glow', makeRoundedBox(doorW - 0.20 * S, doorH - 0.20 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(0, tentBaseY + doorH * 0.5, doorZ - 0.01 * S);
    animGroup.add(doorGlow);

    const zipperTrack = makeMesh('tent_zipper_track', makeRoundedBox(0.055 * S, doorH - 0.16 * S, 0.045 * S, 0.012 * S, 1, 2.5), matDarkIron);
    zipperTrack.position.set(0, tentBaseY + doorH * 0.5, doorZ + 0.02 * S);
    animGroup.add(zipperTrack);

    const zipperPull = makeMesh('tent_zipper_pull', makeRoundedBox(0.09 * S, 0.11 * S, 0.05 * S, 0.02 * S, 1, 2.4), matAccent);
    zipperPull.position.set(0, tentBaseY + doorH * 0.46, doorZ + 0.05 * S);
    animGroup.add(zipperPull);

    // Rolled-up storm flap bolster + twin brass toggles above entry
    const flapBolster = makeMesh(
        'tent_rolled_flap',
        makeTaperedTube([[-doorW * 0.46, tentBaseY + doorH + 0.03 * S, doorZ + 0.07 * S], [doorW * 0.46, tentBaseY + doorH + 0.03 * S, doorZ + 0.07 * S]], 0.075 * S, 10, 8),
        matShell
    );
    animGroup.add(flapBolster);
    const toggleGeo = makeRoundedBox(0.045 * S, 0.17 * S, 0.17 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tog = makeMesh(`tent_flap_toggle_${sgn > 0 ? 'l' : 'r'}`, toggleGeo, matAccent);
        tog.position.set(sgn * doorW * 0.28, tentBaseY + doorH + 0.03 * S, doorZ + 0.07 * S);
        animGroup.add(tog);
    }
    toggleGeo.dispose();

    // Wooden slatted entry duckboard (clamped inside plinth)
    const duckZ = doorZ + 0.36 * S;
    const plankGeo = makeRoundedBox(doorW * 0.92, 0.045 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (let pi = 0; pi < 4; pi++) {
        const plank = makeMesh(`tent_duckboard_plank_${pi + 1}`, plankGeo, matWood);
        plank.position.set(0, L.plinthTopY + 0.045 * S, duckZ - 0.21 * S + pi * 0.14 * S);
        animGroup.add(plank);
    }
    plankGeo.dispose();
    const runnerGeo = makeRoundedBox(0.07 * S, 0.04 * S, 0.56 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const runner = makeMesh(`tent_duckboard_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matWood);
        runner.position.set(sgn * doorW * 0.34, L.plinthTopY + 0.02 * S, duckZ);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    // 6. Side & Rear Frosted Expedition Windows + Rear Thermal Exhaust Vent
    const winW = 0.62 * S, winH = 0.54 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.14 * S, 0.075 * S, 0.08 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.17 * S, winH - 0.17 * S, 0.035 * S, 0.01 * S, 1, 2.5);
    const shutterGeo = makeTaperedTube([[-winW * 0.52, 0, 0], [winW * 0.52, 0, 0]], 0.05 * S, 8, 8);
    const winY = tentBaseY + L.tentH * 0.42;
    const sideWallX = L.tentW * 0.49;
    const sideSlope = Math.atan2(0.07 * L.tentW, 0.34 * L.tentH);

    for (const sgn of [-1, 1]) {
        const wf = makeMesh(`tent_win_frame_${sgn > 0 ? 'l' : 'r'}`, winFrameGeo, matTrim);
        wf.position.set(sgn * sideWallX, winY, tentCenterZ);
        wf.rotation.set(0, sgn * Math.PI * 0.5, 0);
        wf.rotateX(-sideSlope);
        const wg = makeMesh(`tent_win_glass_${sgn > 0 ? 'l' : 'r'}`, winGlassGeo, matGlow, false);
        wg.position.set(sgn * (sideWallX + 0.025 * S), winY, tentCenterZ);
        wg.rotation.set(0, sgn * Math.PI * 0.5, 0);
        wg.rotateX(-sideSlope);
        const sh = makeMesh(`tent_win_shutter_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matAccent);
        sh.position.set(sgn * (sideWallX - 0.01 * S), winY + winH * 0.56, tentCenterZ);
        sh.rotation.y = sgn * Math.PI * 0.5;
        animGroup.add(wf, wg, sh);
    }

    const backWallZ = tentCenterZ - L.tentD * 0.5;
    const backWinF = makeMesh('tent_win_frame_back', winFrameGeo, matTrim);
    backWinF.position.set(0, winY, backWallZ - 0.02 * S);
    backWinF.rotation.y = Math.PI;
    const backWinG = makeMesh('tent_win_glass_back', winGlassGeo, matGlow, false);
    backWinG.position.set(0, winY, backWallZ - 0.04 * S);
    backWinG.rotation.y = Math.PI;
    const backSh = makeMesh('tent_win_shutter_back', shutterGeo, matAccent);
    backSh.position.set(0, winY + winH * 0.56, backWallZ - 0.06 * S);
    backSh.rotation.y = Math.PI;
    animGroup.add(backWinF, backWinG, backSh);
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    shutterGeo.dispose();

    const rearVent = makeMesh('tent_rear_vent_hood', makeRoundedBox(0.56 * S, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.4), matTrim);
    rearVent.position.set(0, tentBaseY + L.tentH * 0.78, backWallZ - 0.04 * S);
    rearVent.rotation.x = 0.26;
    animGroup.add(rearVent);

    // 7. Front Gable 512px Expedition Crest Patch Decal
    const rPatch = 0.19 * S;
    const patchBackGeo = makeLatheProfile([[0, 0], [rPatch, 0], [rPatch, 0.032 * S], [rPatch * 0.92, 0.044 * S], [0, 0.044 * S]], 16);
    patchBackGeo.rotateX(Math.PI * 0.5);
    const patchBacking = makeMesh('tent_patch_backing', patchBackGeo, matTrim);
    patchBacking.position.set(0, tentBaseY + L.tentH * 0.84, frontWallZ - 0.015 * S);
    animGroup.add(patchBacking);

    const patchMat = makeCanvasDecal('mat_tent_patch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.64);
        ctx2d.lineTo(w * 0.38, h * 0.32);
        ctx2d.lineTo(w * 0.52, h * 0.52);
        ctx2d.lineTo(w * 0.68, h * 0.26);
        ctx2d.lineTo(w * 0.84, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARCTIC-04', w * 0.5, h * 0.77, w * 0.64);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.08 });
    mountSurfaceDecal('tent_expedition_patch', patchBacking, patchMat, [rPatch * 1.78, rPatch * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Tensioned Guy Lines, Cord Tensioners & Snow Stakes (Clamped Inside Plinth)
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.28 * S, 0.055 * S, 0.015 * S, 1, 2.5));
    const tensGeo = makeRoundedBox(0.065 * S, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.4);
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const stakeX = Math.min(L.tentW * 0.5 + 0.56 * S, maxStakeX);
    for (const sgn of [-1, 1]) {
        for (const [gi, gz] of [tentCenterZ - L.tentD * 0.36, tentCenterZ + L.tentD * 0.36].entries()) {
            const pTop = [sgn * (L.tentW * 0.44), tentBaseY + L.tentH * 0.58, gz];
            const pBot = [sgn * stakeX, L.plinthTopY + 0.06 * S, gz];
            makeStrutBetween(`tent_guy_line_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`, pTop, pBot, 0.012 * S, matRope, { parent: animGroup, embed: 0.02 * S });

            const stake = makeMesh(`tent_snow_stake_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`, stakeGeo, matAccent);
            stake.position.set(sgn * stakeX, L.plinthTopY + 0.05 * S, gz);
            stake.rotation.z = -sgn * 0.32;
            animGroup.add(stake);

            const tens = makeMesh(`tent_guy_tensioner_${sgn > 0 ? 'l' : 'r'}_${gi + 1}`, tensGeo, matAccent);
            tens.position.set((pTop[0] + pBot[0]) * 0.5, (pTop[1] + pBot[1]) * 0.5, gz);
            animGroup.add(tens);
        }
    }
    stakeGeo.dispose();
    tensGeo.dispose();

    // 9. Hero Asymmetric Stove Chimney Flue, Birch Firewood Rack, Snow Shovel & Camp Lantern
    let exhaustPos = null;
    if (hasStoveAndGear) {
        const flueX = -L.tentW * 0.25;
        const flueZ = tentCenterZ - L.tentD * 0.18;
        const flueBaseY = tentBaseY + L.tentH * 0.78;
        const flueTopY = tentBaseY + L.tentH + 0.86 * S;
        exhaustPos = [flueX, flueTopY + 0.14 * S, flueZ];

        const flueJack = makeMesh('stove_flue_jack', makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.03 * S, 1, 2.5), matDarkIron);
        flueJack.position.set(flueX, flueBaseY + 0.08 * S, flueZ);
        flueJack.rotation.z = 0.52;
        animGroup.add(flueJack);

        const fluePipe = markNamedPart(makeMesh(
            'stove_flue_pipe',
            makeLatheProfile([
                [0, 0], [L.rFlue, 0], [L.rFlue, flueTopY - flueBaseY],
                [L.rFlue * 1.18, flueTopY - flueBaseY + 0.04 * S], [0, flueTopY - flueBaseY + 0.04 * S]
            ], 14),
            matMetal
        ));
        fluePipe.position.set(flueX, flueBaseY - 0.08 * S, flueZ);
        animGroup.add(fluePipe);

        const heatGuard = makeMesh(
            'stove_flue_heatguard',
            makeLatheProfile([[0, 0], [L.rFlue * 1.48, 0], [L.rFlue * 1.48, 0.34 * S], [0, 0.34 * S]], 12),
            matDarkIron
        );
        heatGuard.position.set(flueX, flueBaseY + 0.22 * S, flueZ);
        animGroup.add(heatGuard);

        const sparkCore = makeMesh('stove_flue_ember', makeLatheProfile([[0, 0], [L.rFlue * 0.78, 0], [L.rFlue * 0.78, 0.10 * S], [0, 0.10 * S]], 10), matGlow, false);
        sparkCore.position.set(flueX, flueTopY + 0.02 * S, flueZ);
        animGroup.add(sparkCore);

        const flueCap = makeMesh(
            'stove_flue_cap',
            makeLatheProfile([[0, 0], [L.rFlue * 1.95, 0], [L.rFlue * 1.65, 0.05 * S], [0, 0.14 * S]], 14),
            matDarkIron
        );
        flueCap.position.set(flueX, flueTopY + 0.11 * S, flueZ);
        animGroup.add(flueCap);

        // Birch Firewood Rack & Upright Snow Shovel (Left-Front Plinth)
        const rackX = Math.min(L.tentW * 0.42 + 0.42 * S, L.plinthW * 0.5 - 0.44 * S);
        const rackZ = frontWallZ + 0.44 * S;
        const rackBase = markNamedPart(makeMesh('camp_firewood_rack', makeRoundedBox(0.56 * S, 0.06 * S, 0.42 * S, 0.015 * S, 1, 2.5), matDarkIron));
        rackBase.position.set(rackX, L.plinthTopY + 0.03 * S, rackZ);
        animGroup.add(rackBase);
        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`firewood_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.42 * S, 0.38 * S, 0.015 * S, 1, 2.5), matDarkIron);
            sideRail.position.set(rackX + sgn * 0.26 * S, L.plinthTopY + 0.22 * S, rackZ);
            animGroup.add(sideRail);
        }
        const logGeo = makeLatheProfile([[0, 0], [L.rLog, 0], [L.rLog, 0.44 * S], [0, 0.44 * S]], 8);
        logGeo.rotateX(Math.PI * 0.5);
        for (const [li, lx, ly] of [[1, -0.11, 0.11], [2, 0.02, 0.11], [3, 0.14, 0.11], [4, -0.04, 0.23], [5, 0.09, 0.23]]) {
            const log = makeMesh(`birch_log_${li}`, logGeo, matBirch);
            log.position.set(rackX + lx * S, L.plinthTopY + ly * S, rackZ - 0.22 * S);
            log.rotation.z = (rand() - 0.5) * 0.18;
            animGroup.add(log);
        }
        logGeo.dispose();

        // Upright Snow Shovel planted beside firewood rack
        const shovX = rackX - 0.34 * S;
        const shovZ = rackZ + 0.16 * S;
        const shovBlade = markNamedPart(makeMesh('camp_shovel_blade', makeRoundedBox(0.24 * S, 0.30 * S, 0.04 * S, 0.015 * S, 1, 2.4), matAccent));
        shovBlade.position.set(shovX, L.plinthTopY + 0.14 * S, shovZ);
        shovBlade.rotation.set(-0.14, 0.35, 0.08);
        animGroup.add(shovBlade);
        makeStrutBetween('camp_shovel_shaft', [shovX, L.plinthTopY + 0.22 * S, shovZ], [shovX + 0.06 * S, L.plinthTopY + 0.94 * S, shovZ - 0.08 * S], 0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        const shovGrip = makeMesh('camp_shovel_grip', makeRoundedBox(0.14 * S, 0.05 * S, 0.045 * S, 0.015 * S, 1, 2.4), matTrim);
        shovGrip.position.set(shovX + 0.06 * S, L.plinthTopY + 0.95 * S, shovZ - 0.08 * S);
        shovGrip.rotation.y = 0.35;
        animGroup.add(shovGrip);

        // Hanging Expedition Camp Lantern on Shepherd's Hook (Right-Front Plinth)
        const hookX = -Math.min(L.tentW * 0.42 + 0.34 * S, L.plinthW * 0.5 - 0.34 * S);
        const hookZ = frontWallZ + 0.56 * S;
        const hookPts = [
            [hookX, L.plinthTopY - 0.02 * S, hookZ],
            [hookX, L.plinthTopY + 1.24 * S, hookZ],
            [hookX + 0.08 * S, L.plinthTopY + 1.38 * S, hookZ + 0.08 * S],
            [hookX + 0.22 * S, L.plinthTopY + 1.34 * S, hookZ + 0.14 * S],
            [hookX + 0.24 * S, L.plinthTopY + 1.22 * S, hookZ + 0.16 * S]
        ];
        const hookPole = markNamedPart(makeMesh('camp_lantern_pole', makeTaperedTube(hookPts, 0.022 * S, 14, 8), matDarkIron));
        animGroup.add(hookPole);

        const lantX = hookX + 0.24 * S;
        const lantY = L.plinthTopY + 1.06 * S;
        const lantZ = hookZ + 0.16 * S;
        const lantCap = makeMesh('camp_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.06 * S], [0, 0.08 * S]], 12), matAccent);
        lantCap.position.set(lantX, lantY + 0.08 * S, lantZ);
        const lantGlass = markNamedPart(makeMesh('camp_lantern_glass', makeLatheProfile([[0, 0], [0.078 * S, 0], [0.084 * S, 0.16 * S], [0, 0.16 * S]], 12), matGlow, false));
        lantGlass.position.set(lantX, lantY - 0.08 * S, lantZ);
        const lantBase = makeMesh('camp_lantern_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.06 * S], [0, 0.06 * S]], 12), matDarkIron);
        lantBase.position.set(lantX, lantY - 0.14 * S, lantZ);
        animGroup.add(lantCap, lantGlass, lantBase);
    }

    // 10. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY + 0.06 * S, duckZ + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, tentBaseY + L.tentH * 1.04 + 0.12 * S, tentCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (exhaustPos) {
        addSocket('vfx_exhaust', animGroup, exhaustPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider([iceRim, snowPlinth], { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tentBody, vestHood], { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}