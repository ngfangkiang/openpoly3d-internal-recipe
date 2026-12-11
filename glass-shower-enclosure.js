// Asset: glass_shower_enclosure | Pack: interior | OpenPoly3D V1.0 Recipe
// Frameless walk-in glass shower enclosure with articulated outward-swinging door, recessed niche & spa fixtures.
// Rig: hinge_mechanism (door_l_pivot) | Align: bottom-only | PBR: vinyl_chibi studio interior.

export const meta = {
    id: 'glass_shower_enclosure',
    name: 'Glass Shower Enclosure',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_door', 'bathroom_fixture', 'surface_placement'],
    sceneTags: ['bathroom', 'shower', 'glass', 'interior', 'spa', 'fixture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spa_chrome', options: ['spa_chrome', 'matte_black', 'brushed_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.40, step: 0.15 },
        hasRainBench: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chrome Spa Enclosure', values: { colorway: 'spa_chrome', accentColor: '', widthSpan: 1.15, hasRainBench: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Walk-In', values: { colorway: 'matte_black', accentColor: '', widthSpan: 0.95, hasRainBench: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Brass Suite', values: { colorway: 'brushed_brass', accentColor: '', widthSpan: 1.40, hasRainBench: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Spa Glow', values: { colorway: 'matte_black', accentColor: '#FF9E2C', widthSpan: 1.25, hasRainBench: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Glass Stall', values: { colorway: 'brushed_brass', accentColor: '#00E5FF', widthSpan: 1.15, hasRainBench: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['freestanding_soaking_tub', 'floating_bathroom_vanity', 'heated_towel_warmer', 'ceramic_modern_toilet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spa_chrome', 'matte_black', 'brushed_brass'], 'spa_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.40, 1.15);
    const hasRainBench = options.hasRainBench !== undefined ? Boolean(options.hasRainBench) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasRainBench, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spa_chrome: {
            tray: '#EEF2F5', wall: '#DCE3E8', hardware: '#C4CDD6', darkTrim: '#4E5763',
            wood: '#9C6B3F', towel: '#F4F1EA', glass: '#8FD3F4', bottleA: '#2E7D6F', bottleB: '#C98A4B', glow: '#FFE0A3'
        },
        matte_black: {
            tray: '#E9E4DC', wall: '#464D57', hardware: '#282D35', darkTrim: '#1B1F25',
            wood: '#734B29', towel: '#D8CFC4', glass: '#7FAAC0', bottleA: '#3D5A6C', bottleB: '#A65D3B', glow: '#FF9E2C'
        },
        brushed_brass: {
            tray: '#F3ECE1', wall: '#81968C', hardware: '#D4A24C', darkTrim: '#524634',
            wood: '#B48453', towel: '#FFF6E5', glass: '#98DCF8', bottleA: '#3B6E5C', bottleB: '#B86A4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spa_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const enclW = widthSpan * S;
    const enclD = 1.00 * S;
    const enclH = 2.08 * S;
    const trayH = 0.11 * S;
    const curbW = 0.068 * S;
    const wallThick = 0.064 * S;
    const frameW = 0.032 * S;
    const glassThick = 0.012 * S;
    const trayFloorY = trayH - trayH * 0.46;
    const leftInnerX = -enclW * 0.5 + wallThick;
    const rightGlassX = enclW * 0.5 - curbW * 0.5;
    const backInnerZ = -enclD * 0.5 + wallThick;
    const frontZ = enclD * 0.5 - curbW * 0.5;
    const frontOpenSpan = rightGlassX - leftInnerX - frameW * 1.4;
    const doorW = Math.min(0.68 * S, frontOpenSpan * 0.64);
    const fixedFrontW = Math.max(0.14 * S, frontOpenSpan - doorW);
    const doorHingeX = leftInnerX + frameW * 0.85;
    const doorBotY = trayH + 0.012 * S;
    const doorH = enclH - trayH - frameW - 0.024 * S;
    const nicheY = 1.24 * S;
    const nicheH = 0.34 * S;
    const nicheW = Math.min(0.46 * S, (enclW - wallThick) * 0.44);
    const nicheD = 0.068 * S;
    const benchH = 0.45 * S;

    const L = strictLayout({
        S, enclW, enclD, enclH, trayH, curbW, wallThick, frameW, glassThick,
        trayFloorY, leftInnerX, rightGlassX, backInnerZ, frontZ,
        doorW, fixedFrontW, doorHingeX, doorBotY, doorH,
        nicheY, nicheH, nicheW, nicheD, nicheSillY: nicheY - nicheH * 0.5 + 0.022 * S,
        benchH, maxOpenRad: (95 * Math.PI) / 180,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matTray = makeMat('mat_shower_tray', 'primary_surface', { color: pal.tray, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.35 });
    const matWall = makeMat('mat_shower_wall', 'stone_mineral', { color: pal.wall, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'panel_lines' });
    const matHardware = makeMat('mat_shower_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkTrim = makeMat('mat_shower_trim', 'secondary_trim', { color: pal.darkTrim, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.62, microKind: 'rubber' });
    const matWood = makeMat('mat_shower_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTowel = makeMat('mat_shower_towel', 'cloth_accent', { color: pal.towel, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
    const matBottleA = makeMat('mat_bottle_a', 'secondary_trim', { color: pal.bottleA, roughness: 0.22, metalness: 0.05 });
    const matBottleB = makeMat('mat_bottle_b', 'secondary_trim', { color: pal.bottleB, roughness: 0.24, metalness: 0.05 });
    const matGlass = makeMat('mat_shower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.28,
        depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matGlow = makeMat('mat_shower_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const tempDecalMat = makeCanvasDecal('mat_mixer_temp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#1B222B';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = '#38A8FF';
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.76, Math.PI * 0.75, Math.PI * 1.48); ctx.stroke();
        ctx.strokeStyle = '#FF6B4A';
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.76, Math.PI * 1.52, Math.PI * 2.25); ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('38°', cx, cy + h * 0.02, w * 0.56);
    }, {
        size: 256, clipCircle: true, roughness: 0.14, metalness: 0.05,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spa_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shower_tray) matByName.mat_shower_tray.color.set(p.tray);
        if (matByName.mat_shower_wall) matByName.mat_shower_wall.color.set(p.wall);
        if (matByName.mat_shower_hardware) matByName.mat_shower_hardware.color.set(p.hardware);
        if (matByName.mat_shower_trim) matByName.mat_shower_trim.color.set(p.darkTrim);
        if (matByName.mat_shower_wood) matByName.mat_shower_wood.color.set(p.wood);
        if (matByName.mat_shower_towel) matByName.mat_shower_towel.color.set(p.towel);
        if (matByName.mat_shower_glass) matByName.mat_shower_glass.color.set(p.glass);
        if (matByName.mat_bottle_a) matByName.mat_bottle_a.color.set(p.bottleA);
        if (matByName.mat_bottle_b) matByName.mat_bottle_b.color.set(p.bottleB);
        if (matByName.mat_shower_led) {
            matByName.mat_shower_led.color.set(g);
            setDayEmissive(matByName.mat_shower_led, g, 0.18);
            setNightEmissive(matByName.mat_shower_led, g, 1.55);
        }
        if (matByName.mat_mixer_temp_decal) {
            setNightEmissive(matByName.mat_mixer_temp_decal, g, 1.15);
        }
    });

    // 1. Recessed Stone Shower Tray, Shadow Reveal & Linear Drain
    const trayPlinth = makeMesh('shower_tray_plinth', makeRoundedBox(L.enclW - 0.024 * S, 0.022 * S, L.enclD - 0.024 * S, 0.008 * S, 1, L.smoothness), matDarkTrim);
    trayPlinth.position.set(0, 0.011 * S, 0);
    const trayBase = markNamedPart(makeMesh('shower_tray_base', makeRecessedPanel(L.enclW, L.trayH - 0.014 * S, L.enclD, L.curbW, (L.trayH - 0.014 * S) * 0.52, 0.012 * S, { upAxis: '+y' }), matTray));
    trayBase.position.set(0, 0.014 * S + (L.trayH - 0.014 * S) * 0.5, 0);
    animGroup.add(trayPlinth, trayBase);

    const drainW = L.enclW * 0.44;
    const drainZ = L.backInnerZ + 0.11 * S;
    const drainFrame = markNamedPart(makeMesh('shower_linear_drain', makeRecessedPanel(drainW, 0.014 * S, 0.072 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' }), matHardware));
    drainFrame.position.set(0.06 * S, L.trayFloorY + 0.005 * S, drainZ);
    animGroup.add(drainFrame);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`drain_grate_bar_${i + 2}`, makeRoundedBox(drainW - 0.028 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5), matDarkTrim);
        slat.position.set(0.06 * S, L.trayFloorY + 0.009 * S, drainZ + i * 0.016 * S);
        animGroup.add(slat);
    }

    // Teak slatted floor mat inside tray
    const matW = L.enclW * 0.46, matD = 0.44 * S, matX = 0.08 * S, matZ = 0.10 * S;
    for (const bx of [-matW * 0.34, matW * 0.34]) {
        const bearer = makeMesh(`duckboard_bearer_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.012 * S, matD - 0.04 * S, 0.004 * S, 1, 2.5), matDarkTrim);
        bearer.position.set(matX + bx, L.trayFloorY + 0.006 * S, matZ);
        animGroup.add(bearer);
    }
    for (let i = 0; i < 5; i++) {
        const u = (i / 4) - 0.5;
        const slat = makeMesh(`duckboard_slat_${i + 1}`, makeRoundedBox(matW, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.4), matWood);
        slat.position.set(matX, L.trayFloorY + 0.018 * S, matZ + u * (matD - 0.07 * S));
        animGroup.add(slat);
    }

    // 2. L-Corner Tiled Wet Walls (-Z Back & -X Side) + Rear Plumbing Service Details
    const wallH = L.enclH - L.trayH + 0.015 * S;
    const wallCenterY = L.trayH - 0.015 * S + wallH * 0.5;
    const backWall = markNamedPart(makeMesh('shower_back_wall', makeRoundedBox(L.enclW, wallH, L.wallThick, 0.008 * S, 2, L.smoothness), matWall));
    backWall.position.set(0, wallCenterY, -L.enclD * 0.5 + L.wallThick * 0.5);
    const sideWallLen = L.enclD - L.wallThick;
    const sideWall = markNamedPart(makeMesh('shower_side_wall', makeRoundedBox(L.wallThick, wallH, sideWallLen, 0.008 * S, 2, L.smoothness), matWall));
    sideWall.position.set(-L.enclW * 0.5 + L.wallThick * 0.5, wallCenterY, L.wallThick * 0.5);
    const topCapBack = makeMesh('wall_cap_back', makeRoundedBox(L.enclW + 0.012 * S, 0.024 * S, L.wallThick + 0.012 * S, 0.006 * S, 1, 2.5), matHardware);
    topCapBack.position.set(0, L.enclH + 0.006 * S, -L.enclD * 0.5 + L.wallThick * 0.5);
    const topCapSide = makeMesh('wall_cap_side', makeRoundedBox(L.wallThick + 0.012 * S, 0.024 * S, sideWallLen + 0.012 * S, 0.006 * S, 1, 2.5), matHardware);
    topCapSide.position.set(-L.enclW * 0.5 + L.wallThick * 0.5, L.enclH + 0.006 * S, L.wallThick * 0.5);
    animGroup.add(backWall, sideWall, topCapBack, topCapSide);

    // Back 3/4 Service Access Panel & Hot/Cold Copper/Chrome Plumbing Manifold (-Z outer face)
    const rearPanel = markNamedPart(makeMesh('rear_plumbing_panel', makeRecessedPanel(L.enclW * 0.44, 0.48 * S, 0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDarkTrim));
    rearPanel.position.set(-L.enclW * 0.14, 1.05 * S, -L.enclD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);
    for (const [idx, px] of [-0.08 * S, 0.08 * S].entries()) {
        const pipeX = L.enclW * 0.22 + px;
        makeStrutBetween(`rear_supply_pipe_${idx + 1}`, [pipeX, 0.14 * S, -L.enclD * 0.5 - 0.024 * S], [pipeX, 1.32 * S, -L.enclD * 0.5 - 0.024 * S], 0.012 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
        const bracket = makeMesh(`rear_pipe_clamp_${idx + 1}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5), matDarkTrim);
        bracket.position.set(pipeX, 0.84 * S, -L.enclD * 0.5 - 0.014 * S);
        const valveGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.010 * S, 0.014 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const valve = makeMesh(`rear_shutoff_valve_${idx + 1}`, valveGeo, matHardware);
        valve.rotation.x = -Math.PI * 0.5;
        valve.position.set(pipeX, 0.56 * S, -L.enclD * 0.5 - 0.028 * S);
        animGroup.add(bracket, valve);
        valveGeo.dispose();
    }

    // 3. Recessed Glowing Spa Niche & Apothecary Bottles (+Z face of Back Wall)
    const nicheX = 0.06 * S;
    const nicheFrame = markNamedPart(makeMesh('shower_wall_niche', makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.024 * S, L.nicheD * 0.72, 0.006 * S, { upAxis: '+z' }), matWall));
    nicheFrame.position.set(nicheX, L.nicheY, L.backInnerZ + L.nicheD * 0.5 - 0.008 * S);
    const nicheLed = makeMesh('niche_led_strip', makeRoundedBox(L.nicheW - 0.062 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    nicheLed.position.set(nicheX, L.nicheY + L.nicheH * 0.5 - 0.032 * S, L.backInnerZ + L.nicheD * 0.44);
    animGroup.add(nicheFrame, nicheLed);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.015 * S], [0.028 * S, 0.11 * S],
        [0.014 * S, 0.135 * S], [0.012 * S, 0.155 * S], [0, 0.155 * S]
    ], 12);
    const pumpGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.005 * S, 0.018 * S], [0.005 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const [bIdx, bx] of [-0.075 * S, 0.065 * S].entries()) {
        const bMat = bIdx === 0 ? matBottleA : matBottleB;
        const bMesh = makeMesh(`niche_bottle_${bIdx + 1}`, bottleGeo, bMat);
        bMesh.position.set(nicheX + bx, L.nicheSillY - 0.002 * S, L.backInnerZ + 0.036 * S);
        const pMesh = makeMesh(`niche_pump_${bIdx + 1}`, pumpGeo, matHardware);
        pMesh.position.set(nicheX + bx, L.nicheSillY + 0.152 * S, L.backInnerZ + 0.036 * S);
        const spout = makeMesh(`niche_spout_${bIdx + 1}`, makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matHardware);
        spout.position.set(nicheX + bx + 0.010 * S, L.nicheSillY + 0.180 * S, L.backInnerZ + 0.036 * S);
        animGroup.add(bMesh, pMesh, spout);
    }
    bottleGeo.dispose(); pumpGeo.dispose();

    // 4. Exterior Side Towel Bar & Folded Spa Towel (-X outer face)
    const towelY = 1.18 * S;
    const towelBarX = -L.enclW * 0.5 - 0.068 * S;
    makeStrutBetween('exterior_towel_bar', [towelBarX, towelY, -0.24 * S], [towelBarX, towelY, 0.24 * S], 0.011 * S, matHardware, { parent: animGroup, embed: 0.006 * S });
    for (const sz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`towel_bar_mount_${sz > 0 ? 'f' : 'b'}`, [-L.enclW * 0.5 + 0.010 * S, towelY, sz], [towelBarX, towelY, sz], 0.010 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
    }
    const foldedTowel = markNamedPart(makeMesh('exterior_spa_towel', makeRoundedBox(0.056 * S, 0.34 * S, 0.30 * S, 0.022 * S, 2, 2.2), matTowel));
    foldedTowel.position.set(towelBarX - 0.004 * S, towelY - 0.145 * S, 0);
    animGroup.add(foldedTowel);

    // 5. Thermostatic Mixer Panel, Riser Bar & Handheld Shower Wand (+X face of -X Wall)
    const mixerY = 1.08 * S, mixerZ = 0.02 * S;
    const mixerPlate = markNamedPart(makeMesh('thermostatic_mixer_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.26 * S, 0.14 * S, 0.009 * S, 2, 2.5)), matHardware));
    mixerPlate.position.set(L.leftInnerX + 0.010 * S, mixerY, mixerZ);
    animGroup.add(mixerPlate);
    mountSurfaceDecal('mixer_temp_gauge', mixerPlate, tempDecalMat, [0.068 * S, 0.068 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.068 * S]
    });

    const dialGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 12);
    for (const [dIdx, dy] of [-0.018 * S, -0.078 * S].entries()) {
        const dial = makeMesh(`mixer_dial_${dIdx + 1}`, dialGeo, matDarkTrim);
        dial.rotation.z = -Math.PI * 0.5;
        dial.position.set(L.leftInnerX + 0.022 * S, mixerY + dy, mixerZ);
        animGroup.add(dial);
    }
    dialGeo.dispose();

    // Vertical riser bar & handheld wand
    const riserZ = mixerZ + 0.18 * S;
    const riserX = L.leftInnerX + 0.056 * S;
    makeStrutBetween('handheld_riser_rail', [riserX, 0.96 * S, riserZ], [riserX, 1.72 * S, riserZ], 0.011 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
    for (const ry of [1.00 * S, 1.68 * S]) {
        makeStrutBetween(`riser_bracket_${ry > 1.3 * S ? 'top' : 'bot'}`, [L.leftInnerX - 0.010 * S, ry, riserZ], [riserX, ry, riserZ], 0.010 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
    }
    const wandHolder = makeMesh('handheld_wand_cradle', makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5), matDarkTrim);
    wandHolder.position.set(riserX + 0.012 * S, 1.44 * S, riserZ);
    const wandGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.014 * S, 0.13 * S], [0.034 * S, 0.175 * S], [0.036 * S, 0.195 * S], [0, 0.195 * S]], 12);
    const wand = markNamedPart(makeMesh('handheld_shower_wand', wandGeo, matHardware));
    wand.position.set(riserX + 0.028 * S, 1.36 * S, riserZ);
    wand.rotation.z = -0.34;
    animGroup.add(wandHolder, wand);
    wandGeo.dispose();

    const hosePts = [
        [L.leftInnerX + 0.024 * S, mixerY - 0.125 * S, mixerZ],
        [L.leftInnerX + 0.045 * S, 0.72 * S, mixerZ + 0.04 * S],
        [L.leftInnerX + 0.055 * S, 0.64 * S, mixerZ + 0.12 * S],
        [riserX + 0.028 * S, 0.88 * S, riserZ],
        [riserX + 0.028 * S, 1.36 * S, riserZ]
    ];
    const showerHose = makeMesh('handheld_flex_hose', makeTaperedTube(hosePts, 0.009 * S, 16, 8), matDarkTrim);
    animGroup.add(showerHose);

    // 6. Conditional Structure: Overhead Rainfall Showerhead & Interior Teak Corner Bench
    if (hasRainBench) {
        const rainY = 1.94 * S;
        const rainArmX = 0.02 * S;
        const rainEscutcheon = makeMesh('rain_arm_flange', makeRoundedBox(0.018 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.5), matHardware);
        rainEscutcheon.position.set(L.leftInnerX + 0.006 * S, rainY, mixerZ);
        makeStrutBetween('rain_shower_arm', [L.leftInnerX - 0.010 * S, rainY, mixerZ], [rainArmX, rainY, mixerZ], 0.014 * S, matHardware, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('rain_shower_drop', [rainArmX, rainY + 0.006 * S, mixerZ], [rainArmX, rainY - 0.065 * S, mixerZ], 0.013 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
        const rainHead = markNamedPart(makeMesh('overhead_rain_showerhead', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.020 * S, 0.24 * S, 0.010 * S, 2, 2.4)), matHardware));
        rainHead.position.set(rainArmX, rainY - 0.072 * S, mixerZ);
        const rainNozzleFace = makeMesh('rain_nozzle_plate', makeRoundedBox(0.20 * S, 0.008 * S, 0.20 * S, 0.004 * S, 1, 2.5), matDarkTrim);
        rainNozzleFace.position.set(rainArmX, rainY - 0.082 * S, mixerZ);
        animGroup.add(rainEscutcheon, rainHead, rainNozzleFace);

        // Teak Corner Shower Bench (grounded on L.trayFloorY)
        const bW = 0.36 * S, bD = 0.30 * S;
        const bX = L.leftInnerX + bW * 0.5 + 0.024 * S;
        const bZ = L.backInnerZ + bD * 0.5 + 0.024 * S;
        const bLegH = L.benchH - L.trayFloorY - 0.028 * S;
        const bTop = markNamedPart(makeMesh('shower_teak_bench_top', makeRoundedBox(bW, 0.032 * S, bD, 0.010 * S, 2, 2.4), matWood));
        bTop.position.set(bX, L.benchH - 0.016 * S, bZ);
        animGroup.add(bTop);
        const bLegGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, bLegH], [0, bLegH]], 8);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bl = makeMesh(`bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bLegGeo, matWood);
                bl.position.set(bX + sx * (bW * 0.5 - 0.038 * S), L.trayFloorY - 0.004 * S, bZ + sz * (bD * 0.5 - 0.038 * S));
                animGroup.add(bl);
            }
        }
        bLegGeo.dispose();
        makeStrutBetween('bench_stretcher_front', [bX - bW * 0.38, L.trayFloorY + 0.11 * S, bZ + bD * 0.34], [bX + bW * 0.38, L.trayFloorY + 0.11 * S, bZ + bD * 0.34], 0.011 * S, matDarkTrim, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('bench_stretcher_back', [bX - bW * 0.38, L.trayFloorY + 0.11 * S, bZ - bD * 0.34], [bX + bW * 0.38, L.trayFloorY + 0.11 * S, bZ - bD * 0.34], 0.011 * S, matDarkTrim, { parent: animGroup, embed: 0.012 * S });
        const benchCloth = makeMesh('bench_washcloth', makeRoundedBox(0.14 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.2), matTowel);
        benchCloth.position.set(bX + 0.04 * S, L.benchH + 0.010 * S, bZ);
        benchCloth.rotation.y = 0.14;
        animGroup.add(benchCloth);
    }

    // 7. Tempered Glass Return Panel (+X), Front Fixed Sidelite & Structural Header/Mullions
    const glassH = L.enclH - L.trayH - L.frameW * 0.8;
    const glassCenterY = L.trayH + glassH * 0.5;
    const returnLen = L.frontZ - L.backInnerZ;
    const returnGlass = markNamedPart(makeMesh('glass_side_return', makeRoundedBox(L.glassThick, glassH, returnLen, 0.003 * S, 1, 2.6), matGlass, false));
    returnGlass.position.set(L.rightGlassX, glassCenterY, (L.backInnerZ + L.frontZ) * 0.5);

    const railBotSide = makeMesh('rail_bottom_right', makeRoundedBox(L.frameW, 0.024 * S, returnLen + 0.016 * S, 0.005 * S, 1, 2.5), matHardware);
    railBotSide.position.set(L.rightGlassX, L.trayH + 0.008 * S, (L.backInnerZ + L.frontZ) * 0.5);
    const headerSide = makeMesh('header_bar_right', makeRoundedBox(L.frameW, L.frameW, returnLen + 0.02 * S, 0.006 * S, 1, 2.5), matHardware);
    headerSide.position.set(L.rightGlassX, L.enclH - L.frameW * 0.5, (L.backInnerZ + L.frontZ) * 0.5);
    const cornerPost = markNamedPart(makeMesh('corner_post_front_right', makeRoundedBox(L.frameW, L.enclH - L.trayH, L.frameW, 0.006 * S, 1, 2.5), matHardware));
    cornerPost.position.set(L.rightGlassX, L.trayH + (L.enclH - L.trayH) * 0.5, L.frontZ);

    const frontHeaderSpan = L.rightGlassX - L.leftInnerX;
    const headerFront = markNamedPart(makeMesh('header_bar_front', makeRoundedBox(frontHeaderSpan, L.frameW, L.frameW, 0.006 * S, 1, 2.5), matHardware));
    headerFront.position.set((L.leftInnerX + L.rightGlassX) * 0.5, L.enclH - L.frameW * 0.5, L.frontZ);
    const wallStile = makeMesh('door_hinge_stile', makeRoundedBox(L.frameW, L.enclH - L.trayH, L.frameW, 0.006 * S, 1, 2.5), matHardware);
    wallStile.position.set(L.leftInnerX + L.frameW * 0.45, L.trayH + (L.enclH - L.trayH) * 0.5, L.frontZ);

    const fixedGlassCenterX = L.rightGlassX - L.frameW * 0.5 - L.fixedFrontW * 0.5;
    const fixedFrontGlass = markNamedPart(makeMesh('glass_front_sidelite', makeRoundedBox(L.fixedFrontW, glassH, L.glassThick, 0.003 * S, 1, 2.6), matGlass, false));
    fixedFrontGlass.position.set(fixedGlassCenterX, glassCenterY, L.frontZ);
    const fixedBotRail = makeMesh('rail_bottom_sidelite', makeRoundedBox(L.fixedFrontW + 0.012 * S, 0.024 * S, L.frameW, 0.005 * S, 1, 2.5), matHardware);
    fixedBotRail.position.set(fixedGlassCenterX, L.trayH + 0.008 * S, L.frontZ);
    const doorStrikeMullion = makeMesh('door_strike_mullion', makeRoundedBox(0.020 * S, L.enclH - L.trayH - L.frameW, 0.024 * S, 0.005 * S, 1, 2.5), matHardware);
    doorStrikeMullion.position.set(L.rightGlassX - L.frameW * 0.5 - L.fixedFrontW, L.trayH + (L.enclH - L.trayH - L.frameW) * 0.5, L.frontZ);
    animGroup.add(returnGlass, railBotSide, headerSide, cornerPost, headerFront, wallStile, fixedFrontGlass, fixedBotRail, doorStrikeMullion);

    // Overhead diagonal stabilizer bar
    makeStrutBetween('glass_stabilizer_bar', [L.rightGlassX - 0.01 * S, L.enclH - L.frameW * 0.5, L.backInnerZ + 0.34 * S], [L.rightGlassX - 0.34 * S, L.enclH - L.frameW * 0.5, L.backInnerZ - 0.01 * S], 0.010 * S, matHardware, { parent: animGroup, embed: 0.010 * S });

    // 8. Articulated Hinged Glass Door (door_l_pivot swings outward toward +Z with -Y rotation)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorBotY, L.frontZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * L.maxOpenRad, 0] });

    const doorGlass = markNamedPart(makeMesh('glass_door_leaf', makeRoundedBox(L.doorW - 0.014 * S, L.doorH, L.glassThick, 0.003 * S, 1, 2.6), matGlass, false));
    doorGlass.position.set(L.doorW * 0.5, L.doorH * 0.5, 0);
    const dripSweep = makeMesh('door_bottom_sweep', makeRoundedBox(L.doorW - 0.012 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matDarkTrim);
    dripSweep.position.set(L.doorW * 0.5, 0.006 * S, 0);
    const magStrip = makeMesh('door_magnetic_seal', makeRoundedBox(0.012 * S, L.doorH - 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matDarkTrim);
    magStrip.position.set(L.doorW - 0.008 * S, L.doorH * 0.5, 0);
    doorOff.add(doorGlass, dripSweep, magStrip);

    // Heavy-duty sculpted door hinges
    for (const [hIdx, hy] of [0.22 * S, L.doorH - 0.22 * S].entries()) {
        const hingePlate = makeMesh(`door_hinge_${hIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matHardware);
        hingePlate.position.set(0.022 * S, hy, 0);
        doorOff.add(hingePlate);
    }

    // Back-to-back tubular C-pull door handle
    const handleX = L.doorW - 0.082 * S;
    const handleY0 = 0.80 * S, handleY1 = 1.06 * S;
    for (const [sIdx, hz] of [-0.046 * S, 0.046 * S].entries()) {
        const sideTag = sIdx === 0 ? 'inner' : 'outer';
        makeStrutBetween(`door_handle_${sideTag}`, [handleX, handleY0, hz], [handleX, handleY1, hz], 0.010 * S, matHardware, { parent: doorOff, embed: 0.004 * S });
        for (const hy of [handleY0, handleY1]) {
            makeStrutBetween(`door_handle_post_${sideTag}_${hy > 0.9 * S ? 't' : 'b'}`, [handleX, hy, 0], [handleX, hy, hz], 0.009 * S, matHardware, { parent: doorOff, embed: 0.006 * S });
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0.08 * S, L.trayFloorY + 0.025 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [L.leftInnerX + 0.20 * S, L.benchH, L.backInnerZ + 0.18 * S], [0, Math.PI * 0.25, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [nicheX, L.nicheSillY, L.backInnerZ + 0.036 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.enclH + 0.018 * S, -L.enclD * 0.5 + L.wallThick * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_shower_tray', type: 'box', parentNode: animGroup, center: [0, L.trayH * 0.5, 0], halfExtents: [L.enclW * 0.5, L.trayH * 0.5, L.enclD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_shower_back_wall', type: 'box', parentNode: animGroup, center: [0, L.enclH * 0.5, -L.enclD * 0.5 + L.wallThick * 0.5], halfExtents: [L.enclW * 0.5, L.enclH * 0.5, L.wallThick * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_shower_side_wall', type: 'box', parentNode: animGroup, center: [-L.enclW * 0.5 + L.wallThick * 0.5, L.enclH * 0.5, 0], halfExtents: [L.wallThick * 0.5, L.enclH * 0.5, L.enclD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_shower_glass_right', type: 'box', parentNode: animGroup, center: [L.rightGlassX, L.enclH * 0.5, 0], halfExtents: [L.frameW * 0.5, L.enclH * 0.5, L.enclD * 0.5], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}