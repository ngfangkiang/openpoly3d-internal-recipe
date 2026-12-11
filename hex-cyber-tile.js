// Asset: hex_cyber_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top 1.732m Cyber Strategy Hex Tile with stepped alloy terraces, recessed bays & relay array
// Locked top-center y=0 mating plane, -0.40m dual-strata chassis skirt, dynamic tile_center socket

export const meta = {
    id: 'hex_cyber_tile',
    name: 'Hex Cyber Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'strategy', 'cyber', 'scifi', 'neon', 'colony', 'relay'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyan', options: ['neon_cyan', 'solar_amber', 'crimson_sec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        pylonCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 6, step: 1 },
        hasRelayArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neon Cyan Relay Hex',
            values: { colorway: 'neon_cyan', accentColor: '', elevationLevel: 2, pylonCount: 3, hasRelayArray: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat Grid Pad',
            values: { colorway: 'neon_cyan', accentColor: '', elevationLevel: 1, pylonCount: 2, hasRelayArray: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Citadel Node',
            values: { colorway: 'solar_amber', accentColor: '', elevationLevel: 4, pylonCount: 6, hasRelayArray: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Overdrive Sector',
            values: { colorway: 'crimson_sec', accentColor: '#00E5FF', elevationLevel: 3, pylonCount: 4, hasRelayArray: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Armored Server Bastion',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', elevationLevel: 3, pylonCount: 5, hasRelayArray: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_cyber_conduit_tile', 'hex_cyber_reactor_tile', 'hex_cyber_defense_turret', 'hex_cyber_data_vault'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyan', 'solar_amber', 'crimson_sec'], 'neon_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const pylonCount = clampInt(options.pylonCount, 2, 6, 3);
    const hasRelayArray = options.hasRelayArray !== undefined ? Boolean(options.hasRelayArray) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, pylonCount, hasRelayArray, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neon_cyan: {
            subframe: '#262C36',
            deck: '#3A4352',
            trim: '#2D3542',
            metal: '#9EB0C4',
            glass: '#6CC6E8',
            glow: '#00E5FF'
        },
        solar_amber: {
            subframe: '#2A282D',
            deck: '#45424A',
            trim: '#323038',
            metal: '#C7B08A',
            glass: '#E8B86C',
            glow: '#FF9E2C'
        },
        crimson_sec: {
            subframe: '#24232B',
            deck: '#383644',
            trim: '#2B2834',
            metal: '#A6B0BE',
            glass: '#E87A9A',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const surfaceY = (elevationLevel - 1) * tierH;
    const topY = surfaceY + 0.018;
    const topTierR = elevationLevel === 1 ? 0.99 : 1.0 * (0.82 - (elevationLevel - 2) * 0.13);
    const topApothem = elevationLevel === 1 ? 0.76 : topTierR * 0.866;
    const rCore = Math.min(0.22, topApothem * 0.42);
    const pylonRingR = Math.min(0.39, Math.max(rCore + 0.12, topApothem - 0.11));

    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        tierH,
        surfaceY,
        topY,
        topTierR,
        topApothem,
        rCore,
        pylonRingR,
        pylonH: 0.18 + (elevationLevel - 1) * 0.025
    });

    const matSubframe = makeMat('mat_hex_subframe', 'stone_mineral', {
        color: pal.subframe,
        roughness: 0.88,
        metalness: 0.04,
        microTexture: true,
        microKind: 'carbon_weave',
        weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_hex_deck', 'primary_surface', {
        color: pal.deck,
        roughness: 0.56,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hex_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.32,
        hdrMetalness: 0.65,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_hex_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_hex_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.56,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_hex_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCoreDecal = makeCanvasDecal('mat_hex_pad_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', {
            bgColor: '#1B222C',
            primaryColor: '#5B6B80',
            accentColor: glowHex,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.14,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.68 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.68,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_subframe) matByName.mat_hex_subframe.color.set(p.subframe);
        if (matByName.mat_hex_deck) matByName.mat_hex_deck.color.set(p.deck);
        if (matByName.mat_hex_trim) matByName.mat_hex_trim.color.set(p.trim);
        if (matByName.mat_hex_metal) matByName.mat_hex_metal.color.set(p.metal);
        if (matByName.mat_hex_glass) matByName.mat_hex_glass.color.set(p.glass);
        if (matByName.mat_hex_emissive) {
            matByName.mat_hex_emissive.color.set(g);
            setDayEmissive(matByName.mat_hex_emissive, g, 0.42);
            setNightEmissive(matByName.mat_hex_emissive, g, 1.55);
        }
        if (matByName.mat_hex_pad_decal) {
            setDayEmissive(matByName.mat_hex_pad_decal, g, 0.18);
            setNightEmissive(matByName.mat_hex_pad_decal, g, 0.68);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_subframe_skirt', skirtGeo, matSubframe));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rHex * 0.986), 0.056, 0.011, { axis: 'y', bevelSegments: 2 }));
    const capMesh = markNamedPart(makeMesh('hex_deck_cap', capGeo, matDeck));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.rHex * (0.82 - (lv - 1) * 0.13);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.012, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matDeck : matTrim));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const corePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rCore), 0.028, 0.006, { axis: 'y', bevelSegments: 2 }));
    const corePlinth = markNamedPart(makeMesh('hex_core_plinth', corePlinthGeo, matTrim));
    corePlinth.position.set(0, L.surfaceY + 0.004, 0);
    animGroup.add(corePlinth);
    corePlinthGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, -0.006],
        [L.rCore * 0.72, -0.006],
        [L.rCore * 0.72, 0.004],
        [L.rCore * 0.64, 0.009],
        [0, 0.009]
    ], 16);
    const coreLens = makeMesh('hex_core_lens', coreLensGeo, matGlass, false);
    coreLens.position.set(0, L.topY - 0.005, 0);
    animGroup.add(coreLens);
    coreLensGeo.dispose();

    mountSurfaceDecal('hex_core_glyph_decal', corePlinth, matCoreDecal, [L.rCore * 1.44, L.rCore * 1.44], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.16, 0.032, 0.12, 0.022, 0.015, 0.004, { upAxis: '+y' }));
    const bayDist = elevationLevel === 1 ? 0.56 : L.topApothem * 0.68;
    for (let b = 0; b < 3; b++) {
        const bAng = (b * 2 * Math.PI) / 3 + Math.PI / 6;
        const bx = Math.cos(bAng) * bayDist;
        const bz = Math.sin(bAng) * bayDist;
        const bayMesh = markNamedPart(makeMesh(`hex_cooling_bay_${b + 1}`, bayGeo, matTrim));
        bayMesh.position.set(bx, L.surfaceY + 0.004, bz);
        bayMesh.rotation.y = -bAng + Math.PI * 0.5;
        animGroup.add(bayMesh);
    }
    bayGeo.dispose();

    const bollardGeo = makeRoundedBox(0.056, 0.052, 0.056, 0.012, { segments: 2, smoothness: 2.35, taper: 0.82 });
    const bollardLedGeo = makeRoundedBox(0.032, 0.012, 0.032, 0.004, { segments: 1 });
    const bollardY = elevationLevel === 1 ? 0.0 : L.tierH;
    const bollardDist = elevationLevel === 1 ? 0.74 : 0.66;
    for (let c = 0; c < 6; c++) {
        const cAng = c * (Math.PI / 3) + Math.PI / 6;
        const cx = Math.cos(cAng) * bollardDist;
        const cz = Math.sin(cAng) * bollardDist;
        const bol = makeMesh(`hex_corner_bollard_${c + 1}`, bollardGeo, matMetal);
        bol.position.set(cx, bollardY + 0.014, cz);
        bol.rotation.y = -cAng;
        const led = makeMesh(`hex_bollard_led_${c + 1}`, bollardLedGeo, matEmissive, false);
        led.position.set(cx, bollardY + 0.042, cz);
        led.rotation.y = -cAng;
        animGroup.add(bol, led);
    }
    bollardGeo.dispose();
    bollardLedGeo.dispose();

    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, L.pylonH, 0.088, 0.015, { segments: 2, smoothness: 2.4, taper: 0.84 }));
    const pylonCapGeo = makeRoundedBox(0.118, 0.022, 0.098, 0.007, { segments: 2, smoothness: 2.4 });
    const pylonLedGeo = makeRoundedBox(0.024, L.pylonH * 0.56, 0.016, 0.005, { segments: 1 });
    for (let i = 0; i < pylonCount; i++) {
        const pAng = (i / pylonCount) * Math.PI * 2 + 0.35;
        const px = Math.cos(pAng) * L.pylonRingR;
        const pz = Math.sin(pAng) * L.pylonRingR;
        const jitterY = (rand() - 0.5) * 0.016;
        const pH = L.pylonH + jitterY;

        const pBody = markNamedPart(makeMesh(`hex_server_pylon_${i + 1}`, pylonBodyGeo, matTrim));
        pBody.position.set(px, L.surfaceY + pH * 0.5 - 0.016, pz);
        pBody.rotation.y = -pAng + Math.PI * 0.5;
        animGroup.add(pBody);

        const pCap = makeMesh(`hex_pylon_cap_${i + 1}`, pylonCapGeo, matMetal);
        pCap.position.set(px, L.surfaceY + pH - 0.012, pz);
        pCap.rotation.y = -pAng + Math.PI * 0.5;
        animGroup.add(pCap);

        const ledOff = 0.044;
        const pLed = makeMesh(`hex_pylon_led_${i + 1}`, pylonLedGeo, matEmissive, false);
        pLed.position.set(px - Math.cos(pAng) * ledOff, L.surfaceY + pH * 0.5 - 0.008, pz - Math.sin(pAng) * ledOff);
        pLed.rotation.y = -pAng + Math.PI * 0.5;
        animGroup.add(pLed);

        const cInnerR = L.rCore * 0.86;
        const cPts = [
            [px, L.surfaceY + 0.024, pz],
            [Math.cos(pAng) * ((L.pylonRingR + cInnerR) * 0.5), L.surfaceY + 0.014, Math.sin(pAng) * ((L.pylonRingR + cInnerR) * 0.5)],
            [Math.cos(pAng) * cInnerR, L.surfaceY + 0.008, Math.sin(pAng) * cInnerR]
        ];
        const condGeo = makeTaperedTube(cPts, [0.014, 0.012, 0.012], 8, 6);
        const condMesh = makeMesh(`hex_pylon_conduit_${i + 1}`, condGeo, matMetal);
        animGroup.add(condMesh);
        condGeo.dispose();
    }
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();
    pylonLedGeo.dispose();

    if (hasRelayArray) {
        const rx = -L.pylonRingR * 0.68;
        const rz = -L.pylonRingR * 0.62;
        const relayBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.068, 0.14, 0.016, { segments: 2, smoothness: 2.35, taper: 0.86 }));
        const relayBase = markNamedPart(makeMesh('hex_relay_pedestal', relayBaseGeo, matTrim));
        relayBase.position.set(rx, L.surfaceY + 0.022, rz);
        relayBase.rotation.y = 0.52;
        animGroup.add(relayBase);
        relayBaseGeo.dispose();

        const mastTopY = L.surfaceY + 0.34;
        makeStrutBetween('hex_relay_strut_l', [rx - 0.042, L.surfaceY + 0.042, rz + 0.02], [rx - 0.016, mastTopY, rz], [0.014, 0.010], matMetal, { embed: 0.015, parent: animGroup });
        makeStrutBetween('hex_relay_strut_r', [rx + 0.042, L.surfaceY + 0.042, rz - 0.02], [rx + 0.016, mastTopY, rz], [0.014, 0.010], matMetal, { embed: 0.015, parent: animGroup });

        const beaconCorePivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [rx, mastTopY + 0.036, rz], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
        });

        const collarGeo = makeLatheProfile([
            [0, -0.024],
            [0.056, -0.024],
            [0.068, 0.0],
            [0.056, 0.024],
            [0, 0.024]
        ], 14);
        const collarMesh = markNamedPart(makeMesh('hex_relay_collar', collarGeo, matMetal));
        beaconCorePivot.add(collarMesh);
        collarGeo.dispose();

        const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
        const coreCrystal = markNamedPart(makeMesh('hex_relay_core', coreCrystalGeo, matEmissive, false));
        coreCrystal.scale.set(0.85, 1.45, 0.85);
        beaconCorePivot.add(coreCrystal);
        coreCrystalGeo.dispose();

        const ringPts = makeHexPts(0.092);
        const ringHole = makeHexPts(0.068).reverse();
        const haloRingGeo = makeBeveledExtrude(ringPts, 0.016, 0.004, { axis: 'y', bevelSegments: 1, holes: [ringHole] });
        const haloRing = makeMesh('hex_relay_ring', haloRingGeo, matMetal);
        haloRing.rotation.x = 0.28;
        beaconCorePivot.add(haloRing);
        haloRingGeo.dispose();

        const antGeo = makeLatheProfile([[0, 0], [0.008, 0], [0.004, 0.14], [0, 0.14]], 8);
        const antL = makeMesh('hex_relay_antenna_l', antGeo, matMetal);
        antL.position.set(rx - 0.054, L.surfaceY + 0.048, rz - 0.032);
        const antR = makeMesh('hex_relay_antenna_r', antGeo, matMetal);
        antR.position.set(rx + 0.054, L.surfaceY + 0.048, rz + 0.032);
        antR.scale.set(1, 0.78, 1);
        animGroup.add(antL, antR);
        antGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_cyber_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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