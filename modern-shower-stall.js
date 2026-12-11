// Asset: modern_shower_stall | Pack: interior | OpenPoly3D V1.0 Recipe
// Walk-in glass shower enclosure with recessed tray, illuminated niche, plumbing column, and hinged door.

export const meta = {
    id: 'modern_shower_stall',
    name: 'Modern Glass Shower Stall',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bathroom_fixture', 'openable_door', 'water_valve', 'storage_caddy'],
    sceneTags: ['shower', 'bathroom', 'interior', 'glass', 'fixture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spa_marble', options: ['spa_marble', 'matte_black_slate', 'warm_terrazzo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        hasRainShower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spa Marble Walk-In', values: { colorway: 'spa_marble', accentColor: '', stallWidth: 1.05, hasRainShower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Matte Slate', values: { colorway: 'matte_black_slate', accentColor: '', stallWidth: 0.90, hasRainShower: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Terrazzo', values: { colorway: 'warm_terrazzo', accentColor: '', stallWidth: 1.25, hasRainShower: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Spa Glow', values: { colorway: 'matte_black_slate', accentColor: '#00E5FF', stallWidth: 1.10, hasRainShower: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Handheld Stall', values: { colorway: 'warm_terrazzo', accentColor: '#FF9E2C', stallWidth: 1.15, hasRainShower: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ceramic_vanity_sink', 'freestanding_bathtub', 'heated_towel_rack', 'bathroom_mirror_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spa_marble', 'matte_black_slate', 'warm_terrazzo'], 'spa_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 0.90, 1.25, 1.05);
    const hasRainShower = options.hasRainShower !== undefined ? Boolean(options.hasRainShower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, hasRainShower, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spa_marble: { tile: '#EAE7E1', stone: '#CFCBC2', metal: '#B8C4D0', trim: '#D4A24C', wood: '#A87645', bottleA: '#3B8C5A', bottleB: '#2F6FD6', glass: '#B5E2F5', glow: '#FFF2C6' },
        matte_black_slate: { tile: '#525964', stone: '#3A414A', metal: '#2B3038', trim: '#C8A054', wood: '#8C5B32', bottleA: '#E07A5F', bottleB: '#56A846', glass: '#9FD3EB', glow: '#00E5FF' },
        warm_terrazzo: { tile: '#E6D6C3', stone: '#C4B19C', metal: '#D4A24C', trim: '#6E4726', wood: '#9C6B3F', bottleA: '#C93B4B', bottleB: '#3B8C5A', glass: '#BFE8F7', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.spa_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = stallWidth * S;
    const D = 1.00 * S;
    const H = 2.15 * S;
    const trayH = 0.12 * S;
    const recessD = 0.045 * S;
    const wallT = 0.08 * S;
    const doorH = H - trayH - 0.08 * S;
    const doorW = W - wallT - 0.075 * S;

    const L = strictLayout({
        S, W, D, H, trayH, recessD, wallT,
        trayFloorY: trayH - recessD,
        innerBackZ: -D * 0.5 + wallT,
        innerLeftX: -W * 0.5 + wallT,
        doorH, doorW,
        nicheW: Math.min(0.46 * S, W * 0.44),
        nicheH: 0.30 * S,
        nicheD: 0.085 * S,
        nicheRecess: 0.062 * S,
        hasRainShower: hasRainShower ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matTile = makeMat('mat_stall_tile', 'primary_surface', { color: pal.tile, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines' });
    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matMetal = makeMat('mat_stall_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_stall_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matBottleA = makeMat('mat_stall_bottle_a', 'cloth_accent', { color: pal.bottleA, roughness: 0.42, metalness: 0.04 });
    const matBottleB = makeMat('mat_stall_bottle_b', 'cloth_accent', { color: pal.bottleB, roughness: 0.40, metalness: 0.04 });
    const matGlass = makeMat('mat_stall_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_stall_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matThermoDial = makeCanvasDecal('mat_thermo_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 0.8, Math.PI * 1.45);
        ctx.stroke();
        ctx.strokeStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, Math.PI * 1.55, Math.PI * 2.2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('38°C', w * 0.5, h * 0.52, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08, dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18, nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spa_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_tile) matByName.mat_stall_tile.color.set(p.tile);
        if (matByName.mat_stall_stone) matByName.mat_stall_stone.color.set(p.stone);
        if (matByName.mat_stall_metal) matByName.mat_stall_metal.color.set(p.metal);
        if (matByName.mat_stall_trim) matByName.mat_stall_trim.color.set(p.trim);
        if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
        if (matByName.mat_stall_bottle_a) matByName.mat_stall_bottle_a.color.set(p.bottleA);
        if (matByName.mat_stall_bottle_b) matByName.mat_stall_bottle_b.color.set(p.bottleB);
        if (matByName.mat_stall_glass) matByName.mat_stall_glass.color.set(p.glass);
        if (matByName.mat_stall_glow) {
            matByName.mat_stall_glow.color.set(g);
            setDayEmissive(matByName.mat_stall_glow, g, 0.22);
            setNightEmissive(matByName.mat_stall_glow, g, 1.55);
        }
    });

    // 1. Recessed Shower Tray, Drain & Teak Duckboard
    const trayMesh = markNamedPart(makeMesh(
        'shower_base_tray',
        makeRecessedPanel(L.W, L.trayH, L.D, 0.065 * S, L.recessD, 0.014 * S, { upAxis: '+y' }),
        matStone
    ));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);

    const rDrain = 0.068 * S;
    const drainGeo = makeLatheProfile([[0, 0], [rDrain, 0], [rDrain, 0.012 * S], [rDrain * 0.72, 0.014 * S], [0, 0.010 * S]], 16);
    const drainMesh = markNamedPart(makeMesh('shower_floor_drain', drainGeo, matMetal));
    drainMesh.position.set(0.06 * S, L.trayFloorY - 0.002 * S, -0.06 * S);
    animGroup.add(drainMesh);
    drainGeo.dispose();

    const matBoardW = Math.min(0.46 * S, L.W * 0.44);
    const matBoardD = 0.36 * S;
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`shower_duckboard_slat_${i}`, makeRoundedBox(matBoardW, 0.018 * S, 0.068 * S, 0.006 * S, 1, L.smooth), matWood);
        slat.position.set(0.05 * S, L.trayFloorY + 0.014 * S, 0.16 * S + (i - 1.5) * 0.088 * S);
        animGroup.add(slat);
    }
    for (const sx of [-1, 1]) {
        const runner = makeMesh(`shower_duckboard_runner_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.012 * S, matBoardD - 0.04 * S, 0.004 * S, 1, 2.5), matWood);
        runner.position.set(0.05 * S + sx * (matBoardW * 0.34), L.trayFloorY + 0.005 * S, 0.16 * S);
        animGroup.add(runner);
    }

    // 2. Solid Tiled Back (-Z) & Left Plumbing (-X) Walls + Coping + Accent Trim
    const wallH = L.H - L.trayH + 0.015 * S;
    const wallCenterY = L.trayH - 0.015 * S + wallH * 0.5;

    const backWall = markNamedPart(makeMesh('shower_wall_back', makeRoundedBox(L.W, wallH, L.wallT, 0.012 * S, 2, L.smooth), matTile));
    backWall.position.set(0, wallCenterY, -L.D * 0.5 + L.wallT * 0.5);
    animGroup.add(backWall);

    const sideWallLen = L.D - L.wallT - 0.012 * S;
    const sideWall = markNamedPart(makeMesh('shower_wall_left', makeRoundedBox(L.wallT, wallH, sideWallLen, 0.012 * S, 2, L.smooth), matTile));
    sideWall.position.set(-L.W * 0.5 + L.wallT * 0.5, wallCenterY, L.innerBackZ + sideWallLen * 0.5 + 0.006 * S);
    animGroup.add(sideWall);

    const cornerBead = makeMesh('shower_corner_bead', makeRoundedBox(0.028 * S, wallH + 0.008 * S, 0.028 * S, 0.008 * S, 1, 2.5), matMetal);
    cornerBead.position.set(L.innerLeftX, wallCenterY, L.innerBackZ);
    animGroup.add(cornerBead);

    const copingBack = makeMesh('shower_coping_back', makeRoundedBox(L.W + 0.020 * S, 0.032 * S, L.wallT + 0.018 * S, 0.009 * S, 2, L.smooth), matStone);
    copingBack.position.set(0, L.H + 0.012 * S, -L.D * 0.5 + L.wallT * 0.5);
    const copingLeft = makeMesh('shower_coping_left', makeRoundedBox(L.wallT + 0.018 * S, 0.032 * S, sideWallLen + 0.006 * S, 0.009 * S, 2, L.smooth), matStone);
    copingLeft.position.set(-L.W * 0.5 + L.wallT * 0.5, L.H + 0.012 * S, L.innerBackZ + sideWallLen * 0.5 + 0.009 * S);
    animGroup.add(copingBack, copingLeft);

    const accentBandBack = makeMesh('shower_tile_band_back', makeRoundedBox(L.W - L.wallT - 0.04 * S, 0.048 * S, 0.014 * S, 0.005 * S, 1, 2.5), matTrim);
    accentBandBack.position.set(L.wallT * 0.5, 1.48 * S, L.innerBackZ + 0.006 * S);
    const accentBandLeft = makeMesh('shower_tile_band_left', makeRoundedBox(0.014 * S, 0.048 * S, sideWallLen - 0.04 * S, 0.005 * S, 1, 2.5), matTrim);
    accentBandLeft.position.set(L.innerLeftX + 0.006 * S, 1.48 * S, L.innerBackZ + sideWallLen * 0.5 + 0.012 * S);
    animGroup.add(accentBandBack, accentBandLeft);

    // 3. Illuminated Recessed Shampoo Niche & Toiletries (on -Z inner wall)
    const nicheY = 1.24 * S;
    const nicheX = 0.08 * S;
    const nicheZ = L.innerBackZ + L.nicheD * 0.5 - 0.010 * S;
    const nicheBox = markNamedPart(makeMesh(
        'shower_shampoo_niche',
        makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.024 * S, L.nicheRecess, 0.006 * S, { upAxis: '+z' }),
        matStone
    ));
    nicheBox.position.set(nicheX, nicheY, nicheZ);
    animGroup.add(nicheBox);

    const nicheLed = markNamedPart(makeMesh('shower_niche_led', makeRoundedBox(L.nicheW - 0.065 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false));
    nicheLed.position.set(nicheX, nicheY + L.nicheH * 0.5 - 0.032 * S, L.innerBackZ + 0.036 * S);
    animGroup.add(nicheLed);

    const rBottle = 0.032 * S;
    const bottleGeo = makeLatheProfile([[0, 0], [rBottle, 0], [rBottle * 1.05, 0.04 * S], [rBottle * 0.96, 0.13 * S], [rBottle * 0.42, 0.155 * S], [rBottle * 0.42, 0.18 * S], [0, 0.18 * S]], 12);
    const nicheSillY = nicheY - L.nicheH * 0.5 + 0.022 * S;
    const bottleA = makeMesh('shower_shampoo_bottle_a', bottleGeo, matBottleA);
    bottleA.position.set(nicheX - 0.08 * S, nicheSillY, L.innerBackZ + 0.038 * S);
    const pumpA = makeMesh('shower_shampoo_pump_a', makeRoundedBox(0.018 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.5), matMetal);
    pumpA.position.set(nicheX - 0.08 * S, nicheSillY + 0.185 * S, L.innerBackZ + 0.048 * S);
    const bottleB = makeMesh('shower_shampoo_bottle_b', bottleGeo, matBottleB);
    bottleB.position.set(nicheX + 0.01 * S, nicheSillY, L.innerBackZ + 0.038 * S);
    bottleB.scale.set(0.88, 0.82, 0.88);
    const soapBar = makeMesh('shower_soap_bar', makeRoundedBox(0.082 * S, 0.026 * S, 0.050 * S, 0.010 * S, 2, 2.2), matTile);
    soapBar.position.set(nicheX + 0.115 * S, nicheSillY + 0.013 * S, L.innerBackZ + 0.040 * S);
    soapBar.rotation.y = 0.16;
    animGroup.add(bottleA, pumpA, bottleB, soapBar);
    bottleGeo.dispose();

    // 4. Exterior Rear Plumbing Access Hatch & Supply Risers (Back 3/4 Polish)
    const rearHatch = markNamedPart(makeMesh(
        'shower_rear_access_hatch',
        makeRecessedPanel(0.36 * S, 0.44 * S, 0.038 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matStone
    ));
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(-0.14 * S, 1.04 * S, -L.D * 0.5 - 0.012 * S);
    animGroup.add(rearHatch);

    const rPipe = 0.016 * S;
    const valveGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const [idx, px] of [0.16 * S, 0.28 * S].entries()) {
        makeStrutBetween(`shower_rear_pipe_${idx}`, [px, 0.16 * S, -L.D * 0.5 - 0.034 * S], [px, 1.82 * S, -L.D * 0.5 - 0.034 * S], rPipe, matTrim, { parent: animGroup, embed: 0.008 * S });
        for (const cy of [0.42 * S, 1.15 * S, 1.68 * S]) {
            const clampMesh = makeMesh(`shower_rear_clamp_${idx}_${Math.round(cy * 100)}`, makeRoundedBox(0.056 * S, 0.028 * S, 0.048 * S, 0.006 * S, 1, 2.5), matMetal);
            clampMesh.position.set(px, cy, -L.D * 0.5 - 0.020 * S);
            animGroup.add(clampMesh);
        }
        const valve = makeMesh(`shower_rear_valve_${idx}`, valveGeo, idx === 0 ? matBottleA : matBottleB);
        valve.rotation.x = Math.PI * 0.5;
        valve.position.set(px, 0.86 * S, -L.D * 0.5 - 0.056 * S);
        animGroup.add(valve);
    }
    valveGeo.dispose();

    // 5. Interior Plumbing Column, Mixer Valve, Lever Pivot & Handheld Wand (on -X wall)
    const mixerY = 1.08 * S;
    const mixerZ = 0.02 * S;
    const mixerBody = markNamedPart(makeMesh(
        'shower_mixer_valve',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.135 * S, 0.23 * S, 0.014 * S, 2, L.smooth)),
        matMetal
    ));
    mixerBody.position.set(L.innerLeftX + 0.024 * S, mixerY, mixerZ);
    animGroup.add(mixerBody);
    mountSurfaceDecal('shower_thermo_dial_decal', mixerBody, matThermoDial, [0.072 * S, 0.072 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.052 * S, 0]
    });

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.innerLeftX + 0.062 * S, mixerY, mixerZ + 0.062 * S], {
        role: 'valve_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.55, 0, 0] });
    const leverStem = makeMesh('shower_lever_stem', makeRoundedBox(0.036 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
    leverStem.position.set(0.014 * S, 0, 0);
    const leverHandle = makeMesh('shower_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matTrim);
    leverHandle.position.set(0.030 * S, 0.036 * S, 0);
    leverOff.add(leverStem, leverHandle);

    const railX = L.innerLeftX + 0.058 * S;
    const railZ = -0.02 * S;
    makeStrutBetween('shower_riser_rail', [railX, mixerY + 0.05 * S, railZ], [railX, 1.96 * S, railZ], 0.015 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    const flangeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 12);
    for (const fy of [1.26 * S, 1.90 * S]) {
        const flange = makeMesh(`shower_rail_flange_${Math.round(fy * 100)}`, flangeGeo, matMetal);
        flange.rotation.z = -Math.PI * 0.5;
        flange.position.set(L.innerLeftX - 0.004 * S, fy, railZ);
        animGroup.add(flange);
        makeStrutBetween(`shower_rail_standoff_${Math.round(fy * 100)}`, [L.innerLeftX, fy, railZ], [railX, fy, railZ], 0.011 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
    }
    flangeGeo.dispose();

    const cradleY = 1.46 * S;
    const wandCradle = makeMesh('shower_wand_cradle', makeRoundedBox(0.052 * S, 0.044 * S, 0.056 * S, 0.010 * S, 1, 2.5), matTrim);
    wandCradle.position.set(railX + 0.018 * S, cradleY, railZ + 0.026 * S);
    const wandGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.14 * S], [0.048 * S, 0.21 * S], [0.048 * S, 0.23 * S], [0, 0.23 * S]], 14);
    const wandMesh = markNamedPart(makeMesh('shower_handheld_wand', wandGeo, matMetal));
    wandMesh.position.set(railX + 0.036 * S, cradleY - 0.04 * S, railZ + 0.038 * S);
    wandMesh.rotation.z = -0.38;
    const hosePts = [
        [L.innerLeftX + 0.046 * S, mixerY - 0.062 * S, mixerZ - 0.055 * S],
        [L.innerLeftX + 0.065 * S, 0.78 * S, mixerZ - 0.045 * S],
        [railX + 0.055 * S, 0.72 * S, railZ + 0.045 * S],
        [railX + 0.044 * S, 1.05 * S, railZ + 0.042 * S],
        [railX + 0.036 * S, cradleY - 0.032 * S, railZ + 0.038 * S]
    ];
    const hoseMesh = makeMesh('shower_flex_hose', makeTaperedTube(hosePts, 0.011 * S, 18, 8), matTrim);
    animGroup.add(wandCradle, wandMesh, hoseMesh);
    wandGeo.dispose();

    // 6. Structure Knob: Overhead Rain Shower Arm + Disc + Corner Teak Bench
    if (hasRainShower) {
        const armPts = [
            [railX, 1.94 * S, railZ],
            [railX, 2.08 * S, railZ],
            [railX + 0.14 * S, 2.11 * S, railZ],
            [0.02 * S, 2.09 * S, railZ],
            [0.02 * S, 2.01 * S, railZ]
        ];
        const rainArm = markNamedPart(makeMesh('shower_rain_arm', makeTaperedTube(armPts, 0.016 * S, 16, 10), matMetal));
        const rRainHead = 0.135 * S;
        const rainHeadGeo = makeLatheProfile([[0, 0], [rRainHead * 0.96, 0], [rRainHead, 0.014 * S], [rRainHead * 0.86, 0.032 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]], 18);
        const rainHead = markNamedPart(makeMesh('shower_rain_head', rainHeadGeo, matMetal));
        rainHead.position.set(0.02 * S, 1.965 * S, railZ);
        const rainBezel = makeMesh('shower_rain_bezel', makeLatheProfile([[0, 0], [rRainHead * 0.88, 0], [rRainHead * 0.88, 0.008 * S], [0, 0.008 * S]], 18), matTrim);
        rainBezel.position.set(0.02 * S, 1.961 * S, railZ);
        animGroup.add(rainArm, rainHead, rainBezel);
        rainHeadGeo.dispose();

        const benchW = 0.34 * S;
        const benchD = 0.28 * S;
        const benchTopY = L.trayFloorY + 0.42 * S;
        const benchX = L.innerLeftX + benchW * 0.5 + 0.035 * S;
        const benchZ = L.innerBackZ + benchD * 0.5 + 0.035 * S;
        const benchSeat = markNamedPart(makeMesh('shower_corner_bench_seat', makeRoundedBox(benchW, 0.036 * S, benchD, 0.010 * S, 2, L.smooth), matWood));
        benchSeat.position.set(benchX, benchTopY, benchZ);
        animGroup.add(benchSeat);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bx = benchX + sx * (benchW * 0.38);
                const bz = benchZ + sz * (benchD * 0.36);
                makeStrutBetween(`shower_bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [bx, L.trayFloorY - 0.006 * S, bz], [bx, benchTopY - 0.012 * S, bz], 0.016 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
            }
        }
    }

    // 7. Fixed Right (+X) Tempered Glass Side Panel & Frame
    const frameX = L.W * 0.5 - 0.032 * S;
    const frameH = L.H - L.trayH - 0.02 * S;
    const frameCenterY = L.trayH - 0.006 * S + frameH * 0.5;
    const postRearR = makeMesh('shower_post_rear_r', makeRoundedBox(0.036 * S, frameH, 0.036 * S, 0.008 * S, 1, 2.5), matMetal);
    postRearR.position.set(frameX, frameCenterY, L.innerBackZ + 0.018 * S);
    const postFrontR = markNamedPart(makeMesh('shower_post_front_r', makeRoundedBox(0.036 * S, frameH, 0.036 * S, 0.008 * S, 1, 2.5), matMetal));
    postFrontR.position.set(frameX, frameCenterY, L.D * 0.5 - 0.032 * S);
    const postFrontL = makeMesh('shower_post_front_l', makeRoundedBox(0.036 * S, frameH, 0.036 * S, 0.008 * S, 1, 2.5), matMetal);
    postFrontL.position.set(L.innerLeftX + 0.018 * S, frameCenterY, L.D * 0.5 - 0.032 * S);

    const sideSpanZ = (L.D * 0.5 - 0.050 * S) - (L.innerBackZ + 0.036 * S);
    const sideMidZ = (L.D * 0.5 - 0.050 * S + L.innerBackZ + 0.036 * S) * 0.5;
    const sideTopRail = makeMesh('shower_side_rail_top', makeRoundedBox(0.032 * S, 0.034 * S, sideSpanZ + 0.016 * S, 0.006 * S, 1, 2.5), matMetal);
    sideTopRail.position.set(frameX, L.H - 0.042 * S, sideMidZ);
    const sideBotRail = makeMesh('shower_side_rail_bot', makeRoundedBox(0.032 * S, 0.028 * S, sideSpanZ + 0.016 * S, 0.006 * S, 1, 2.5), matMetal);
    sideBotRail.position.set(frameX, L.trayH + 0.008 * S, sideMidZ);
    const sideGlass = markNamedPart(makeMesh('shower_glass_side_r', makeRoundedBox(0.014 * S, frameH - 0.072 * S, sideSpanZ + 0.004 * S, 0.004 * S, 1, 2.6), matGlass, false));
    sideGlass.position.set(frameX, frameCenterY, sideMidZ);

    const headerSpanX = (frameX - 0.018 * S) - (L.innerLeftX + 0.036 * S);
    const headerMidX = (frameX - 0.018 * S + L.innerLeftX + 0.036 * S) * 0.5;
    const topHeader = markNamedPart(makeMesh('shower_front_header', makeRoundedBox(headerSpanX + 0.016 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, 2.5), matMetal));
    topHeader.position.set(headerMidX, L.H - 0.042 * S, L.D * 0.5 - 0.032 * S);
    animGroup.add(postRearR, postFrontR, postFrontL, sideTopRail, sideBotRail, sideGlass, topHeader);

    // 8. Hinged Front (+Z) Glass Door (swings outward toward +Z via negative Y rotation)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.innerLeftX + 0.036 * S, L.trayH + 0.022 * S + L.doorH * 0.5, L.D * 0.5 - 0.032 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const stileT = 0.028 * S;
    const doorStileL = makeMesh('shower_door_stile_l', makeRoundedBox(stileT, L.doorH, 0.028 * S, 0.006 * S, 1, 2.5), matMetal);
    doorStileL.position.set(stileT * 0.5, 0, 0);
    const doorStileR = makeMesh('shower_door_stile_r', makeRoundedBox(stileT, L.doorH, 0.028 * S, 0.006 * S, 1, 2.5), matMetal);
    doorStileR.position.set(L.doorW - stileT * 0.5, 0, 0);
    const doorRailTop = makeMesh('shower_door_rail_top', makeRoundedBox(L.doorW - stileT * 2 + 0.008 * S, stileT, 0.026 * S, 0.006 * S, 1, 2.5), matMetal);
    doorRailTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - stileT * 0.5, 0);
    const doorRailBot = makeMesh('shower_door_rail_bot', makeRoundedBox(L.doorW - stileT * 2 + 0.008 * S, stileT, 0.026 * S, 0.006 * S, 1, 2.5), matMetal);
    doorRailBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + stileT * 0.5, 0);
    const doorGlass = markNamedPart(makeMesh('shower_door_glass', makeRoundedBox(L.doorW - stileT * 2 + 0.004 * S, L.doorH - stileT * 2 + 0.004 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlass, false));
    doorGlass.position.set(L.doorW * 0.5, 0, 0);

    const hingeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.068 * S], [0, 0.068 * S]], 10);
    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
        const hinge = makeMesh(`shower_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
        hinge.position.set(0, hy - 0.034 * S, 0.012 * S);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const handleX = L.doorW - 0.088 * S;
    const handleBarOut = markNamedPart(makeMesh('shower_door_handle_out', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.34 * S, 0.020 * S, 0.007 * S, 2, 2.5)), matTrim));
    handleBarOut.position.set(handleX, -0.06 * S, 0.048 * S);
    const handleBarIn = makeMesh('shower_door_handle_in', makeRoundedBox(0.020 * S, 0.34 * S, 0.020 * S, 0.007 * S, 2, 2.5), matTrim);
    handleBarIn.position.set(handleX, -0.06 * S, -0.048 * S);
    for (const sy of [-0.18 * S, 0.06 * S]) {
        makeStrutBetween(`shower_handle_standoff_${sy > 0 ? 'top' : 'bot'}`, [handleX, sy, -0.046 * S], [handleX, sy, 0.046 * S], 0.009 * S, matTrim, { parent: doorOff, embed: 0.004 * S });
    }
    doorOff.add(doorStileL, doorStileR, doorRailTop, doorRailBot, doorGlass, handleBarOut, handleBarIn);

    // 9. Standard Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0.04 * S, L.trayFloorY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('slot_1', animGroup, [nicheX, nicheSillY, L.innerBackZ + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.H + 0.028 * S, -L.D * 0.5 + L.wallT * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(trayMesh, { name: 'col_stall_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(backWall, { name: 'col_stall_wall_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sideWall, { name: 'col_stall_wall_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sideGlass, { name: 'col_stall_glass_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorGlass, { name: 'col_stall_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}