// Asset: rts_mining_rig | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Resource Extractor with Rotary Vertical Auger, Lattice Derrick & Asymmetric Ore Silo
export const meta = {
    id: 'rts_mining_rig',
    name: 'RTS Mining Rig',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'resource_extractor', 'pipe_ports', 'night_lights'],
    sceneTags: ['rts', 'mining', 'rig', 'drill', 'extractor', 'industrial', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'cobalt_command', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        derrickTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasOreSiloAndCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Amber Extractor', values: { colorway: 'hazard_amber', accentColor: '', footprintWidth: 4.4, derrickTiers: 2, hasOreSiloAndCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Drill', values: { colorway: 'cobalt_command', accentColor: '', footprintWidth: 3.8, derrickTiers: 1, hasOreSiloAndCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Syndicate Derrick', values: { colorway: 'crimson_syndicate', accentColor: '', footprintWidth: 5.0, derrickTiers: 3, hasOreSiloAndCrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Refinery', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', footprintWidth: 4.4, derrickTiers: 3, hasOreSiloAndCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Field Bore Rig', values: { colorway: 'cobalt_command', accentColor: '#FF9E2C', footprintWidth: 4.7, derrickTiers: 2, hasOreSiloAndCrane: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_generator', 'rts_ore_harvester', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCogPoints, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'cobalt_command', 'crimson_syndicate'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const derrickTiers = clampInt(options.derrickTiers, 1, 3, 2);
    const hasOreSiloAndCrane = options.hasOreSiloAndCrane !== undefined ? Boolean(options.hasOreSiloAndCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, derrickTiers, hasOreSiloAndCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#E09A2B', trim: '#3D4550', frame: '#2E343E', machined: '#C4D0DC', ore: '#22D3EE', glow: '#FF9E2C' },
        cobalt_command: { armor: '#2F6FD6', trim: '#46505E', frame: '#28303B', machined: '#CCD6E0', ore: '#38BDF8', glow: '#00E5FF' },
        crimson_syndicate: { armor: '#C23B46', trim: '#3A3E48', frame: '#262932', machined: '#D4A24C', ore: '#F43F5E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tierH = 1.05 * S;
    const derrickH = (1.65 + derrickTiers * 1.05) * S;

    const L = strictLayout({
        S,
        plinthW: footprintWidth * S,
        plinthH: 0.30 * S,
        plinthD: footprintWidth * S,
        deckY: 0.30 * S,
        rCollar: 0.72 * S,
        rDrill: 0.24 * S,
        derrickBaseHalf: 0.92 * S,
        derrickTopHalf: 0.50 * S,
        tierH,
        derrickH,
        crownY: 0.30 * S + derrickH,
        drillPivotY: 0.30 * S + derrickH * 0.5,
        cabinX: -(footprintWidth * 0.27) * S,
        cabinZ: (footprintWidth * 0.24) * S,
        cabinW: 1.38 * S,
        cabinH: 1.32 * S,
        cabinD: 1.24 * S,
        genZ: -(footprintWidth * 0.30) * S,
        genW: 2.10 * S,
        genH: 1.18 * S,
        genD: 0.98 * S,
        rGear: 0.36 * S,
        siloX: (footprintWidth * 0.30) * S,
        siloZ: (footprintWidth * 0.08) * S,
        rSilo: 0.56 * S,
        siloH: 2.15 * S
    });

    const matConcrete = makeMat('mat_rig_concrete', 'stone_mineral', {
        color: '#5A616C', roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_rig_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.20, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rig_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matTrim = makeMat('mat_rig_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.72
    });
    const matAuger = makeMat('mat_rig_auger', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFlywheel = makeMat('mat_rig_flywheel', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_rig_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matOre = makeMat('mat_rig_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.24, metalness: 0.32,
        emissive: pal.ore, emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: pal.ore, dayEmissiveIntensity: 0.14, nightEmissive: pal.ore, nightEmissiveIntensity: 0.65
    });
    const matGlass = makeMat('mat_rig_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rig_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_armor) matByName.mat_rig_armor.color.set(p.armor);
        if (matByName.mat_rig_trim) matByName.mat_rig_trim.color.set(p.trim);
        if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
        if (matByName.mat_rig_auger) matByName.mat_rig_auger.color.set(p.machined);
        if (matByName.mat_rig_flywheel) matByName.mat_rig_flywheel.color.set(p.machined);
        if (matByName.mat_rig_ore) {
            matByName.mat_rig_ore.color.set(p.ore);
            setDayEmissive(matByName.mat_rig_ore, p.ore, 0.14);
            setNightEmissive(matByName.mat_rig_ore, p.ore, 0.65);
        }
        if (matByName.mat_rig_glow) {
            matByName.mat_rig_glow.color.set(g);
            setDayEmissive(matByName.mat_rig_glow, g, 0.28);
            setNightEmissive(matByName.mat_rig_glow, g, 1.50);
        }
    });

    const baseGroup = makeGroup('rig_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('rig_foundation_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const deckPlate = markNamedPart(makeMesh('rig_steel_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.36 * S, 0.12 * S, L.plinthD - 0.36 * S, 0.03 * S, 2, 2.55)), matTrim));
    deckPlate.position.set(0, L.deckY + 0.05 * S, 0);
    baseGroup.add(deckPlate);

    const padGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.03 * S, 1, 2.5);
    const footCapGeo = makeRoundedBox(0.34 * S, 0.10 * S, 0.34 * S, 0.02 * S, 1, 2.6);
    const padOffX = L.plinthW * 0.5 - 0.28 * S;
    const padOffZ = L.plinthD * 0.5 - 0.28 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`rig_corner_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * padOffX, L.deckY + 0.06 * S, sz * padOffZ);
            const cap = makeMesh(`rig_corner_clamp_${tag}`, footCapGeo, matArmor);
            cap.position.set(sx * padOffX, L.deckY + 0.16 * S, sz * padOffZ);
            baseGroup.add(pad, cap);
        }
    }
    padGeo.dispose(); footCapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar + 0.14 * S, 0], [L.rCollar + 0.14 * S, 0.16 * S],
        [L.rCollar, 0.28 * S], [L.rCollar * 0.82, 0.28 * S], [L.rCollar * 0.72, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const boreCollar = markNamedPart(makeMesh('rig_bore_collar', collarGeo, matFrame));
    boreCollar.position.set(0, L.deckY + 0.08 * S, 0);
    baseGroup.add(boreCollar);
    collarGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rCollar * 0.90, 0.042 * S, 8, 20);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('rig_bore_status_ring', collarRingGeo, matGlow, false);
    collarRing.position.set(0, L.deckY + 0.36 * S, 0);
    baseGroup.add(collarRing);
    collarRingGeo.dispose();

    const oreChunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 17 })));
    for (let i = 0; i < 5; i++) {
        const ang = -0.35 + i * 0.42;
        const rOrb = L.rCollar + 0.24 * S;
        const chunk = makeMesh(`rig_ore_vein_${i + 1}`, oreChunkGeo, matOre);
        chunk.position.set(Math.cos(ang) * rOrb, L.deckY + 0.18 * S, Math.sin(ang) * rOrb + 0.12 * S);
        chunk.rotation.set(0.2 * i, ang, 0.15 * (i % 2 === 0 ? 1 : -1));
        chunk.scale.setScalar(0.82 + (i % 3) * 0.18);
        baseGroup.add(chunk);
    }
    oreChunkGeo.dispose();

    const derrickGroup = makeGroup('rig_derrick_group');
    animGroup.add(derrickGroup);

    const legBotY = L.deckY + 0.10 * S;
    const legTopY = L.crownY - 0.12 * S;
    const cornerSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let c = 0; c < cornerSigns.length; c++) {
        const [sx, sz] = cornerSigns[c];
        const pBot = [sx * L.derrickBaseHalf, legBotY, sz * L.derrickBaseHalf];
        const pTop = [sx * L.derrickTopHalf, legTopY, sz * L.derrickTopHalf];
        makeStrutBetween(`derrick_leg_${c + 1}`, pBot, pTop, [0.095 * S, 0.072 * S], matFrame, { parent: derrickGroup, embed: 0.04 * S });
        const foot = makeMesh(`derrick_foot_${c + 1}`, makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.03 * S, 1, 2.5), matArmor);
        foot.position.set(pBot[0], legBotY + 0.10 * S, pBot[2]);
        derrickGroup.add(foot);
    }

    for (let t = 1; t <= derrickTiers; t++) {
        const u0 = (t - 1) / derrickTiers;
        const u1 = t / derrickTiers;
        const y0 = legBotY + u0 * (legTopY - legBotY);
        const y1 = legBotY + u1 * (legTopY - legBotY);
        const h0 = L.derrickBaseHalf + (L.derrickTopHalf - L.derrickBaseHalf) * u0;
        const h1 = L.derrickBaseHalf + (L.derrickTopHalf - L.derrickBaseHalf) * u1;

        for (let side = 0; side < 4; side++) {
            const [ax, az] = cornerSigns[side];
            const [bx, bz] = cornerSigns[(side + 1) % 4];
            makeStrutBetween(`derrick_ring_t${t}_s${side + 1}`, [ax * h1, y1, az * h1], [bx * h1, y1, bz * h1], 0.048 * S, matTrim, { parent: derrickGroup, embed: 0.025 * S });
            const off = (side % 2 === 0 ? 0.014 : -0.014) * S;
            makeStrutBetween(`derrick_xbrace_a_t${t}_s${side + 1}`, [ax * h0, y0 + 0.08 * S, az * h0], [bx * h1, y1 - 0.06 * S, bz * h1], 0.032 * S, matFrame, { parent: derrickGroup, embed: 0.02 * S });
            makeStrutBetween(`derrick_xbrace_b_t${t}_s${side + 1}`, [bx * h0 + off, y0 + 0.08 * S, bz * h0 + off], [ax * h1 + off, y1 - 0.06 * S, az * h1 + off], 0.030 * S, matFrame, { parent: derrickGroup, embed: 0.02 * S });
        }
    }

    const crownW = L.derrickTopHalf * 2.38;
    const crownBlock = markNamedPart(makeMesh('rig_crown_block', bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.44 * S, crownW, 0.05 * S, 2, 2.5)), matArmor));
    crownBlock.position.set(0, L.crownY + 0.14 * S, 0);
    derrickGroup.add(crownBlock);

    const crownCap = makeMesh('rig_crown_cap', makeRoundedBox(crownW * 0.78, 0.16 * S, crownW * 0.78, 0.03 * S, 2, 2.55), matFrame);
    crownCap.position.set(0, L.crownY + 0.42 * S, 0);
    derrickGroup.add(crownCap);

    const topBeaconBase = makeMesh('rig_crown_beacon_base', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.09 * S], [0, 0.09 * S]], 12), matFrame);
    topBeaconBase.position.set(0, L.crownY + 0.49 * S, 0);
    const topBeacon = makeMesh('rig_crown_beacon', new THREE.SphereGeometry(0.11 * S, 12, 10), matGlow, false);
    topBeacon.position.set(0, L.crownY + 0.62 * S, 0);
    derrickGroup.add(topBeaconBase, topBeacon);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillPivotY, 0], {
        role: 'drill_auger', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 1.2 }
    }));

    const shaftHalfH = L.derrickH * 0.48;
    const shaftGeo = makeLatheProfile([
        [0, -shaftHalfH],
        [L.rDrill * 0.25, -shaftHalfH],
        [L.rDrill * 1.35, -shaftHalfH + 0.42 * S],
        [L.rDrill * 0.74, -shaftHalfH + 0.56 * S],
        [L.rDrill * 0.74, shaftHalfH - 0.24 * S],
        [L.rDrill * 1.28, shaftHalfH - 0.16 * S],
        [L.rDrill * 1.28, shaftHalfH],
        [0, shaftHalfH]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('rig_drill_shaft', shaftGeo, matAuger)));
    shaftGeo.dispose();

    const augerHelixGeo = wrapRibbonOnSurface(
        (y, t) => L.rDrill * (0.76 + 0.52 * (1 - t * 0.28)),
        -shaftHalfH + 0.34 * S,
        shaftHalfH - 0.32 * S,
        { turns: 3.5, samples: 44, thickness: 0.055 * S, width: 0.16 * S, embed: 0.02 * S, profile: 'strap' }
    );
    rotorPivot.add(markNamedPart(makeMesh('rig_drill_auger_helix', augerHelixGeo, matAuger)));
    augerHelixGeo.dispose();

    const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.36 * S, 0.22 * S, 0.012 * S, 1, 2.5));
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const cutter = makeMesh(`rig_drill_cutter_${k + 1}`, cutterGeo, matFrame);
        cutter.position.set(Math.cos(ang) * L.rDrill * 0.92, -shaftHalfH + 0.26 * S, Math.sin(ang) * L.rDrill * 0.92);
        cutter.rotation.y = -ang;
        rotorPivot.add(cutter);
    }
    cutterGeo.dispose();

    const cabinBaseY = L.deckY + 0.10 * S;
    const cabinBody = markNamedPart(makeMesh('rig_control_cabin', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.5, 0.94)), matArmor));
    cabinBody.position.set(L.cabinX, cabinBaseY + L.cabinH * 0.5, L.cabinZ);
    baseGroup.add(cabinBody);

    const cabinRoof = makeMesh('rig_cabin_roof', makeRoundedBox(L.cabinW + 0.16 * S, 0.14 * S, L.cabinD + 0.22 * S, 0.04 * S, 2, 2.5), matFrame);
    cabinRoof.position.set(L.cabinX, cabinBaseY + L.cabinH + 0.04 * S, L.cabinZ + 0.04 * S);
    cabinRoof.rotation.x = 0.08;
    baseGroup.add(cabinRoof);

    const hatchY = cabinBaseY + 0.62 * S;
    const taperAtHatch = 1 - 0.06 * ((hatchY - cabinBaseY) / L.cabinH);
    const cabinFrontZ = L.cabinZ + L.cabinD * 0.5 * taperAtHatch;
    const hatchPanel = markNamedPart(makeMesh('rig_front_hatch', makeRecessedPanel(0.76 * S, 0.96 * S, 0.20 * S, 0.08 * S, 0.14 * S, 0.018 * S), matFrame));
    hatchPanel.position.set(L.cabinX, hatchY, cabinFrontZ + 0.08 * S);
    baseGroup.add(hatchPanel);

    const stencilMat = makeCanvasDecal('mat_rig_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#222832', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RIG-04', w * 0.5, h * 0.56, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('rig_hatch_decal', hatchPanel, stencilMat, [0.52 * S, 0.52 * S], { face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.006 * S, parent: baseGroup });

    const sideWin = makeMesh('rig_cabin_viewport_frame', makeRecessedPanel(0.16 * S, 0.48 * S, 0.72 * S, 0.06 * S, 0.10 * S, 0.014 * S, { upAxis: '-x' }), matFrame);
    sideWin.position.set(L.cabinX - L.cabinW * 0.5 - 0.02 * S, cabinBaseY + 0.84 * S, L.cabinZ);
    const sideGlass = makeMesh('rig_cabin_viewport_glass', makeRoundedBox(0.04 * S, 0.34 * S, 0.58 * S, 0.01 * S, 1, 2.6), matGlass, false);
    sideGlass.position.set(L.cabinX - L.cabinW * 0.5 - 0.04 * S, cabinBaseY + 0.84 * S, L.cabinZ);
    const sideGlow = makeMesh('rig_cabin_console_glow', makeRoundedBox(0.05 * S, 0.18 * S, 0.42 * S, 0.01 * S, 1, 2.6), matGlow, false);
    sideGlow.position.set(L.cabinX - L.cabinW * 0.5 + 0.01 * S, cabinBaseY + 0.80 * S, L.cabinZ);
    baseGroup.add(sideWin, sideGlass, sideGlow);

    const genBaseY = L.deckY + 0.10 * S;
    const genHousing = markNamedPart(makeMesh('rig_generator_block', bakeConvexEdgeHighlight(makeRoundedBox(L.genW, L.genH, L.genD, 0.05 * S, 2, 2.5)), matTrim));
    genHousing.position.set(-0.22 * S, genBaseY + L.genH * 0.5, L.genZ);
    baseGroup.add(genHousing);

    const finGeo = makeRoundedBox(1.52 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rig_gen_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(-0.22 * S, genBaseY + 0.24 * S + f * 0.22 * S, L.genZ - L.genD * 0.5 - 0.04 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const stackGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.14 * S], [0.105 * S, 0.18 * S],
        [0.105 * S, 0.92 * S], [0.135 * S, 1.02 * S], [0.095 * S, 1.06 * S], [0, 1.06 * S]
    ], 12);
    for (let st = 0; st < 2; st++) {
        const stack = makeMesh(`rig_exhaust_stack_${st + 1}`, stackGeo, matFrame);
        stack.position.set(-0.68 * S + st * 0.36 * S, genBaseY + L.genH - 0.04 * S, L.genZ - 0.12 * S);
        baseGroup.add(stack);
    }
    stackGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.58 * S, genBaseY + 0.62 * S, L.genZ - L.genD * 0.5 - 0.16 * S], {
        role: 'turbine_flywheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.48), 0.11 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('rig_turbine_gear', cogGeo, matFlywheel)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.09 * S], [0.12 * S, -0.09 * S], [0.12 * S, 0.09 * S], [0, 0.09 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('rig_turbine_hub', hubGeo, matFrame));
    hubGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.15 * S, 0.06 * S], [0.15 * S, 0.22 * S], [0, 0.22 * S]], 12);
    const portL = makeMesh('rig_pipe_port_l', flangeGeo, matFrame);
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(-0.22 * S - L.genW * 0.5, genBaseY + 0.54 * S, L.genZ);
    const portR = makeMesh('rig_pipe_port_r', flangeGeo, matFrame);
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(-0.22 * S + L.genW * 0.5, genBaseY + 0.54 * S, L.genZ);
    baseGroup.add(portL, portR);
    flangeGeo.dispose();

    let siloGroup = null;
    if (hasOreSiloAndCrane) {
        siloGroup = makeGroup('rig_silo_group');
        animGroup.add(siloGroup);

        const siloBaseY = L.deckY + 0.44 * S;
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 0.35, 0], [L.rSilo, 0.38 * S],
            [L.rSilo, L.siloH - 0.36 * S], [L.rSilo * 1.06, L.siloH - 0.32 * S],
            [L.rSilo * 1.06, L.siloH - 0.18 * S], [L.rSilo * 0.72, L.siloH], [0, L.siloH]
        ], 18);
        const siloTank = markNamedPart(makeMesh('rig_ore_silo', siloGeo, matArmor));
        siloTank.position.set(L.siloX, siloBaseY, L.siloZ);
        siloGroup.add(siloTank);
        siloGeo.dispose();

        for (let leg = 0; leg < 4; leg++) {
            const ang = (leg / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pA = [L.siloX + Math.cos(ang) * (L.rSilo * 0.88), L.deckY + 0.08 * S, L.siloZ + Math.sin(ang) * (L.rSilo * 0.88)];
            const pB = [L.siloX + Math.cos(ang) * (L.rSilo * 0.76), siloBaseY + 0.42 * S, L.siloZ + Math.sin(ang) * (L.rSilo * 0.76)];
            makeStrutBetween(`rig_silo_leg_${leg + 1}`, pA, pB, 0.055 * S, matFrame, { parent: siloGroup, embed: 0.03 * S });
        }

        const dialPod = makeMesh('rig_silo_gauge_pod', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.14 * S], [0, 0.14 * S]], 14), matFrame);
        dialPod.rotation.x = Math.PI * 0.5;
        dialPod.position.set(L.siloX, siloBaseY + 1.02 * S, L.siloZ + L.rSilo - 0.02 * S);
        siloGroup.add(dialPod);

        const gaugeMat = makeCanvasDecal('mat_rig_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181D26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('rig_silo_gauge_face', dialPod, gaugeMat, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: siloGroup });

        const levelStrip = makeMesh('rig_silo_ore_level', makeRoundedBox(0.10 * S, 0.72 * S, 0.08 * S, 0.02 * S, 1, 2.5), matOre, false);
        levelStrip.position.set(L.siloX + L.rSilo * 0.96, siloBaseY + 1.06 * S, L.siloZ);
        siloGroup.add(levelStrip);

        const chuteStart = [L.rCollar * 0.76, L.deckY + 0.42 * S, L.siloZ];
        const chuteEnd = [L.siloX - L.rSilo * 0.76, siloBaseY + L.siloH * 0.68, L.siloZ];
        const dx = chuteEnd[0] - chuteStart[0], dy = chuteEnd[1] - chuteStart[1];
        const chuteLen = Math.hypot(dx, dy);
        const chuteAngle = Math.atan2(dy, dx);
        const chuteFrame = markNamedPart(makeMesh('rig_ore_conveyor_trough', makeRoundedBox(chuteLen + 0.16 * S, 0.18 * S, 0.44 * S, 0.03 * S, 1, 2.5), matFrame));
        chuteFrame.position.set((chuteStart[0] + chuteEnd[0]) * 0.5, (chuteStart[1] + chuteEnd[1]) * 0.5, L.siloZ);
        chuteFrame.rotation.z = chuteAngle;
        const chuteBelt = makeMesh('rig_ore_conveyor_belt', makeRoundedBox(chuteLen + 0.06 * S, 0.06 * S, 0.34 * S, 0.015 * S, 1, 2.6), matRubber);
        chuteBelt.position.set((chuteStart[0] + chuteEnd[0]) * 0.5, (chuteStart[1] + chuteEnd[1]) * 0.5 + 0.09 * S, L.siloZ);
        chuteBelt.rotation.z = chuteAngle;
        siloGroup.add(chuteFrame, chuteBelt);

        const mastX = L.siloX + 0.18 * S, mastZ = L.genZ - 0.08 * S;
        makeStrutBetween('rig_comms_mast', [mastX, L.deckY + 0.08 * S, mastZ], [mastX, L.deckY + 2.65 * S, mastZ], [0.055 * S, 0.032 * S], matFrame, { parent: siloGroup, embed: 0.04 * S });
        const dishGeo = makeLatheProfile([[0, 0], [0.28 * S, 0.12 * S], [0.26 * S, 0.16 * S], [0, 0.06 * S]], 14);
        const dish = makeMesh('rig_comms_dish', dishGeo, matTrim);
        dish.position.set(mastX, L.deckY + 2.38 * S, mastZ + 0.06 * S);
        dish.rotation.x = Math.PI * 0.36;
        const mastLight = makeMesh('rig_comms_beacon', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlow, false);
        mastLight.position.set(mastX, L.deckY + 2.70 * S, mastZ);
        siloGroup.add(dish, mastLight);
        dishGeo.dispose();
    }

    addSocket('front_entry', animGroup, [L.cabinX, L.deckY + 0.10 * S, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownY + 0.72 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-0.22 * S - L.genW * 0.5 - 0.22 * S, genBaseY + 0.54 * S, L.genZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.22 * S + L.genW * 0.5 + 0.22 * S, genBaseY + 0.54 * S, L.genZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_rig_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(derrickGroup, { name: 'col_rig_derrick', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (siloGroup) addAutoCollider(siloGroup, { name: 'col_rig_silo', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}