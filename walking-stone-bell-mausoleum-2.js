// Asset: walking_stone_bell_mausoleum | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Blueprint: Colossal 4-legged walking gothic stone mausoleum with articulated stone legs,
// swinging underbelly bronze bell, recessed front doors, rotating astrolabe halo, and soul-flame braziers.

export const meta = {
    id: 'walking_stone_bell_mausoleum',
    name: 'Walking Stone Bell Mausoleum',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['articulated_walker', 'swinging_bell', 'openable_doors', 'rotating_halo'],
    sceneTags: ['mausoleum', 'walker', 'gothic', 'stone', 'bell', 'colossus', 'fantasy', 'mech'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_basalt', options: ['weathered_basalt', 'mossy_limestone', 'obsidian_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBelfrySpire: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Mausoleum', values: { colorway: 'weathered_basalt', accentColor: '', legSpread: 1.0, hasBelfrySpire: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ruined Crypt Walker', values: { colorway: 'mossy_limestone', accentColor: '', legSpread: 0.85, hasBelfrySpire: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Grand Basilica', values: { colorway: 'obsidian_gilded', accentColor: '', legSpread: 1.2, hasBelfrySpire: true, openAmount: 0.5, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Toll Night', values: { colorway: 'weathered_basalt', accentColor: '#00E5FF', legSpread: 1.05, hasBelfrySpire: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Mossy Citadel', values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', legSpread: 1.15, hasBelfrySpire: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_stone_brazier', 'runic_bell_shrine', 'colossal_stone_golem', 'mossy_crypt_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_basalt', 'mossy_limestone', 'obsidian_gilded'], 'weathered_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasBelfrySpire = options.hasBelfrySpire !== undefined ? Boolean(options.hasBelfrySpire) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasBelfrySpire, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_basalt: { stone: '#6E747E', trim: '#4A505A', moss: '#4E6E4A', bronze: '#9E7B47', iron: '#353B44', glass: '#7FB6D4', glow: '#00E5FF' },
        mossy_limestone: { stone: '#9B9688', trim: '#6D685C', moss: '#527B43', bronze: '#B6894A', iron: '#3E434B', glass: '#92C7B8', glow: '#FF9E2C' },
        obsidian_gilded: { stone: '#3A3E48', trim: '#262A32', moss: '#3B5852', bronze: '#D4A24C', iron: '#22262E', glass: '#9F8CE8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.65 * S,
        deckW: 1.96 * S,
        deckH: 0.28 * S,
        deckD: 2.08 * S,
        chapelW: 1.38 * S,
        chapelH: 1.02 * S,
        chapelD: 1.48 * S,
        deckTopY: 0.14 * S,
        plinthH: 0.16 * S,
        rCoxa: 0.94 * S,
        rKnee: 1.48 * S * legSpread,
        rFoot: 1.88 * S * legSpread,
        footH: 0.18 * S,
        bellPivotY: -0.30 * S,
        bellH: 0.86 * S,
        rBellMouth: 0.44 * S,
        rDome: 0.52 * S,
        rHaloRing: 0.66 * S,
        roofTopY: (hasBelfrySpire ? 3.08 : 2.18) * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_moss_crust', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.02, microKind: 'bark'
    });
    const matBronze = makeMat('mat_bronze_bell', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_chrome_rod', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_stained_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_soul_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalLintel = makeCanvasDecal('decal_mausoleum_lintel', (ctx, w, h) => {
        ctx.fillStyle = '#323740';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = Math.max(4, w * 0.016);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.floor(h * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REQUIEM · VII', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.18, transparent: false });

    const decalRose = makeCanvasDecal('decal_gothic_rose', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#242936';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.strokeStyle = pal.bronze;
            ctx.lineWidth = w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.92, cy + Math.sin(ang) * r * 0.92);
            ctx.stroke();
            ctx.fillStyle = i % 2 === 0 ? glowHex : pal.glass;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang + Math.PI / 8) * r * 0.56, cy + Math.sin(ang + Math.PI / 8) * r * 0.56, r * 0.14, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.22, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_moss_crust) matByName.mat_moss_crust.color.set(p.moss);
        if (matByName.mat_bronze_bell) matByName.mat_bronze_bell.color.set(p.bronze);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_stained_glass) matByName.mat_stained_glass.color.set(p.glass);
        if (matByName.mat_soul_glow) {
            matByName.mat_soul_glow.color.set(g);
            setDayEmissive(matByName.mat_soul_glow, g, 0.35);
            setNightEmissive(matByName.mat_soul_glow, g, 1.55);
        }
        if (matByName.decal_gothic_rose) {
            setDayEmissive(matByName.decal_gothic_rose, g, 0.25);
            setNightEmissive(matByName.decal_gothic_rose, g, 1.25);
        }
    });

    // 1. Primary Structural Root: Mausoleum Chassis & Stepped Stone Platform
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-8, 8], y: [-12, 12], z: [-8, 8] }
    }));

    const deckSlab = markNamedPart(makeMesh(
        'mausoleum_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, L.smooth)),
        matStone
    ));
    chassisPivot.add(deckSlab);

    const underbellyPlinth = makeMesh(
        'underbelly_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.36 * S, 0.16 * S, L.deckD - 0.36 * S, 0.04 * S, 2, L.smooth, 1.08)),
        matTrim
    );
    underbellyPlinth.position.set(0, -L.deckH * 0.5 - 0.08 * S, 0);
    chassisPivot.add(underbellyPlinth);

    const vaultRingGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.58 * S, 0.06 * S], [0.48 * S, 0.10 * S], [0, 0.10 * S]
    ], 16);
    const underbellyVaultRing = makeMesh('underbelly_vault_ring', vaultRingGeo, matTrim);
    underbellyVaultRing.position.set(0, -L.deckH * 0.5 - 0.22 * S, 0);
    chassisPivot.add(underbellyVaultRing);

    const upperPlinth = makeMesh(
        'sanctuary_upper_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.22 * S, L.plinthH, L.deckD - 0.22 * S, 0.04 * S, 2, L.smooth, 0.96)),
        matTrim
    );
    upperPlinth.position.set(0, L.deckTopY + L.plinthH * 0.5, 0);
    chassisPivot.add(upperPlinth);

    // 2. Sanctuary Nave, Cornice, Parapet, Dome & Rotating Astrolabe Halo
    const naveBaseY = L.deckTopY + L.plinthH;
    const naveMesh = markNamedPart(makeMesh(
        'sanctuary_nave',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chapelW, L.chapelH, L.chapelD, 0.045 * S, 2, L.smooth, 0.94)),
        matStone
    ));
    naveMesh.position.set(0, naveBaseY + L.chapelH * 0.5, 0);
    chassisPivot.add(naveMesh);

    const corniceY = naveBaseY + L.chapelH;
    const corniceSlab = makeMesh(
        'sanctuary_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chapelW + 0.12 * S, 0.12 * S, L.chapelD + 0.12 * S, 0.03 * S, 2, L.smooth)),
        matTrim
    );
    corniceSlab.position.set(0, corniceY + 0.06 * S, 0);
    chassisPivot.add(corniceSlab);

    const parapetY = corniceY + 0.12 * S;
    const parapetSlab = makeMesh(
        'sanctuary_parapet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chapelW - 0.08 * S, 0.14 * S, L.chapelD - 0.08 * S, 0.03 * S, 2, L.smooth, 0.95)),
        matStone
    );
    parapetSlab.position.set(0, parapetY + 0.07 * S, 0);
    chassisPivot.add(parapetSlab);

    const domeBaseY = parapetY + 0.13 * S;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDome + 0.04 * S, 0],
        [L.rDome + 0.04 * S, 0.08 * S],
        [L.rDome, 0.14 * S],
        [L.rDome * 0.86, 0.34 * S],
        [L.rDome * 0.56, 0.52 * S],
        [L.rDome * 0.24, 0.62 * S],
        [0, 0.64 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('sanctuary_dome', domeGeo, matTrim));
    domeMesh.position.set(0, domeBaseY, 0);
    chassisPivot.add(domeMesh);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const rx = Math.cos(ang), rz = Math.sin(ang);
        makeStrutBetween(
            `dome_rib_${i}`,
            [rx * (L.rDome + 0.01 * S), domeBaseY + 0.06 * S, rz * (L.rDome + 0.01 * S)],
            [rx * 0.10 * S, domeBaseY + 0.60 * S, rz * 0.10 * S],
            [0.045 * S, 0.032 * S],
            matBronze,
            { parent: chassisPivot, embed: 0.02 * S, radialSeg: 8 }
        );
    }

    // Mandatory rotary_mechanism joint: Rotating Astrolabe Reliquary Halo
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', chassisPivot, [0, domeBaseY + 0.36 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));
    const haloGeo = new THREE.TorusGeometry(L.rHaloRing, 0.036 * S, 8, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('astrolabe_halo_ring', haloGeo, matBronze));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const stud = makeMesh(`halo_rune_node_${i}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.09 * S, 0.02 * S, 1, 2.5), matGlow, false);
        stud.position.set(Math.cos(ang) * L.rHaloRing, 0, Math.sin(ang) * L.rHaloRing);
        ringOuterPivot.add(stud);
        makeStrutBetween(
            `halo_spoke_${i}`,
            [Math.cos(ang) * 0.36 * S, 0, Math.sin(ang) * 0.36 * S],
            [Math.cos(ang) * L.rHaloRing, 0, Math.sin(ang) * L.rHaloRing],
            [0.018 * S, 0.018 * S],
            matIron,
            { parent: ringOuterPivot, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    // Corner Gothic Buttress Piers around Sanctuary
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(
                `corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.chapelH + 0.08 * S, 0.24 * S, 0.03 * S, 2, L.smooth, 0.84)),
                matTrim
            );
            pier.position.set(sx * (L.chapelW * 0.5 - 0.02 * S), naveBaseY + (L.chapelH + 0.08 * S) * 0.5, sz * (L.chapelD * 0.5 - 0.02 * S));
            chassisPivot.add(pier);
        }
    }

    // 3. Front Recessed Gothic Portico & Articulated Twin Mausoleum Doors
    const frontWallZ = L.chapelD * 0.5;
    const vestibuleW = 0.78 * S, vestibuleH = 0.84 * S, vestibuleD = 0.28 * S;
    const vestibule = markNamedPart(makeMesh(
        'front_portico_vestibule',
        makeRecessedPanel(vestibuleW, vestibuleH, vestibuleD, 0.09 * S, 0.22 * S, 0.015 * S),
        matTrim
    ));
    vestibule.position.set(0, naveBaseY + vestibuleH * 0.5, frontWallZ + vestibuleD * 0.5 - 0.04 * S);
    chassisPivot.add(vestibule);

    const doorHingeZ = frontWallZ + vestibuleD - 0.05 * S;
    const doorLeafW = 0.275 * S, doorLeafH = 0.64 * S, doorLeafD = 0.055 * S;
    const openRad = openAmount * 1.15;

    for (const [side, sgn, openDir] of [['l', 1, 1], ['r', -1, -1]]) {
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * doorLeafW, naveBaseY + 0.09 * S + doorLeafH * 0.5, doorHingeZ], {
            role: 'hinge_door', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: openDir > 0 ? [0, 85] : [-85, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, openDir * openRad, 0] });
        const leaf = makeMesh(
            `mausoleum_door_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW - 0.01 * S, doorLeafH, doorLeafD, 0.015 * S, 2, L.smooth)),
            matIron
        );
        leaf.position.set(-sgn * doorLeafW * 0.5, 0, 0);
        const strap = makeMesh(`door_strap_${side}`, makeRoundedBox(doorLeafW * 0.82, 0.055 * S, doorLeafD + 0.018 * S, 0.01 * S, 1, 2.5), matBronze);
        strap.position.set(-sgn * doorLeafW * 0.5, 0.14 * S, 0);
        const ringGeo = new THREE.TorusGeometry(0.045 * S, 0.012 * S, 6, 12);
        const knocker = makeMesh(`door_knocker_${side}`, ringGeo, matBronze);
        knocker.position.set(-sgn * doorLeafW * 0.72, -0.02 * S, doorLeafD * 0.5 + 0.015 * S);
        doorOffset.add(leaf, strap, knocker);
    }

    for (const sgn of [-1, 1]) {
        const colGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.09 * S, 0.07 * S], [0.065 * S, 0.10 * S],
            [0.058 * S, vestibuleH - 0.08 * S], [0.088 * S, vestibuleH], [0, vestibuleH]
        ], 12);
        const col = makeMesh(`portico_col_${sgn > 0 ? 'l' : 'r'}`, colGeo, matStone);
        col.position.set(sgn * 0.44 * S, naveBaseY, frontWallZ + 0.24 * S);
        chassisPivot.add(col);
    }

    const pedimentPts = [[-0.54 * S, 0], [0.54 * S, 0], [0, 0.34 * S]];
    const pediment = makeMesh(
        'portico_pediment',
        bakeConvexEdgeHighlight(makeBeveledExtrude(pedimentPts, 0.30 * S, 0.02 * S, { axis: 'z', bevelSegments: 2 })),
        matStone
    );
    pediment.position.set(0, naveBaseY + vestibuleH - 0.02 * S, frontWallZ + 0.14 * S);
    chassisPivot.add(pediment);

    const lintelHost = makeMesh(
        'portico_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.13 * S, 0.12 * S, 0.018 * S, 2, L.smooth)),
        matTrim
    );
    lintelHost.position.set(0, naveBaseY + vestibuleH + 0.01 * S, frontWallZ + 0.25 * S);
    chassisPivot.add(lintelHost);
    mountSurfaceDecal('lintel_plaque_decal', lintelHost, decalLintel, [0.76 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: false, parent: chassisPivot
    });

    // 4. Side Lancet Windows & Rear Gothic Rose Apse (Back-3/4 Polish)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const winFrame = makeMesh(
            `side_window_${side}`,
            makeRecessedPanel(0.14 * S, 0.56 * S, 0.42 * S, 0.06 * S, 0.09 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        winFrame.position.set(sgn * (L.chapelW * 0.5 + 0.02 * S), naveBaseY + 0.54 * S, 0);
        const winGlow = makeMesh(`side_window_core_${side}`, makeRoundedBox(0.03 * S, 0.40 * S, 0.26 * S, 0.008 * S, 1, 2.4), matGlow, false);
        winGlow.position.set(sgn * (L.chapelW * 0.5 + 0.015 * S), naveBaseY + 0.54 * S, 0);
        const winGlass = makeMesh(`side_window_glass_${side}`, makeRoundedBox(0.02 * S, 0.42 * S, 0.28 * S, 0.006 * S, 1, 2.4), matGlass, false);
        winGlass.position.set(sgn * (L.chapelW * 0.5 + 0.055 * S), naveBaseY + 0.54 * S, 0);
        chassisPivot.add(winFrame, winGlow, winGlass);
    }

    const rearApse = makeMesh(
        'rear_apse_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.86 * S, 0.24 * S, 0.035 * S, 2, L.smooth, 0.94)),
        matTrim
    );
    rearApse.position.set(0, naveBaseY + 0.43 * S, -L.chapelD * 0.5 - 0.08 * S);
    chassisPivot.add(rearApse);

    const roseBezelGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.06 * S], [0.20 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    roseBezelGeo.rotateX(-Math.PI * 0.5);
    const roseBezel = makeMesh('rear_rose_bezel', roseBezelGeo, matBronze);
    roseBezel.position.set(0, naveBaseY + 0.56 * S, -L.chapelD * 0.5 - 0.19 * S);
    chassisPivot.add(roseBezel);
    mountSurfaceDecal('rear_rose_decal', roseBezel, decalRose, [0.36 * S, 0.36 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: false, parent: chassisPivot
    });

    // 5. Hero Asymmetry: Left Monolithic Cairn & Right Hanging Lantern Crane
    const cairnBase = makeMesh('asym_runic_cairn', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.52 * S, 0.18 * S, 0.03 * S, 2, L.smooth, 0.78)), matStone);
    cairnBase.position.set(0.78 * S, L.deckTopY + 0.24 * S, -0.34 * S);
    cairnBase.rotation.set(0.04, 0.22, -0.06);
    const cairnMoss = makeMesh('asym_cairn_moss', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1, seed: 31 }), matMoss);
    cairnMoss.position.set(0.76 * S, L.deckTopY + 0.06 * S, -0.30 * S);
    chassisPivot.add(cairnBase, cairnMoss);

    makeStrutBetween('asym_lantern_post', [-0.78 * S, L.deckTopY - 0.02 * S, 0.38 * S], [-0.78 * S, L.deckTopY + 0.76 * S, 0.38 * S], [0.038 * S, 0.028 * S], matIron, { parent: chassisPivot, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('asym_lantern_arm', [-0.78 * S, L.deckTopY + 0.72 * S, 0.38 * S], [-0.94 * S, L.deckTopY + 0.78 * S, 0.50 * S], [0.024 * S, 0.018 * S], matIron, { parent: chassisPivot, embed: 0.02 * S, radialSeg: 6 });
    const censerBody = makeMesh('asym_hanging_censer', makeRoundedBox(0.12 * S, 0.18 * S, 0.12 * S, 0.025 * S, 1, 2.4), matGlow, false);
    censerBody.position.set(-0.94 * S, L.deckTopY + 0.62 * S, 0.50 * S);
    makeStrutBetween('asym_censer_chain', [-0.94 * S, L.deckTopY + 0.78 * S, 0.50 * S], [-0.94 * S, L.deckTopY + 0.70 * S, 0.50 * S], [0.012 * S, 0.012 * S], matBronze, { parent: chassisPivot, embed: 0.015 * S, radialSeg: 6 });
    chassisPivot.add(censerBody);

    // 6. Optional Structure: Upper Gothic Belfry Spire, Corner Pinnacles & Soul-Braziers
    if (hasBelfrySpire) {
        const belfryBaseY = domeBaseY + 0.58 * S;
        const belfryPlinth = makeMesh('belfry_base_drum', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.46 * S, 0.02 * S, 2, L.smooth)), matStone);
        belfryPlinth.position.set(0, belfryBaseY + 0.05 * S, 0);
        chassisPivot.add(belfryPlinth);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `belfry_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * 0.16 * S, belfryBaseY + 0.08 * S, sz * 0.16 * S],
                    [sx * 0.14 * S, belfryBaseY + 0.48 * S, sz * 0.14 * S],
                    [0.038 * S, 0.032 * S],
                    matStone,
                    { parent: chassisPivot, embed: 0.02 * S, radialSeg: 8 }
                );
            }
        }
        const belfryCore = makeMesh('belfry_soul_beacon', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 17 }), matGlow, false);
        belfryCore.position.set(0, belfryBaseY + 0.28 * S, 0);
        chassisPivot.add(belfryCore);

        const spireGeo = makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.08 * S], [0.12 * S, 0.34 * S], [0.03 * S, 0.56 * S], [0, 0.58 * S]
        ], 12);
        const spireMesh = markNamedPart(makeMesh('belfry_gothic_spire', spireGeo, matBronze));
        spireMesh.position.set(0, belfryBaseY + 0.46 * S, 0);
        chassisPivot.add(spireMesh);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pinGeo = makeLatheProfile([
                    [0, 0], [0.10 * S, 0], [0.09 * S, 0.24 * S], [0.04 * S, 0.52 * S], [0, 0.58 * S]
                ], 8);
                const pin = makeMesh(`parapet_pinnacle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matStone);
                pin.position.set(sx * 0.58 * S, parapetY + 0.12 * S, sz * 0.62 * S);
                chassisPivot.add(pin);

                const brazierPed = makeMesh(
                    `deck_brazier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.025 * S, 2, L.smooth, 1.12)),
                    matIron
                );
                brazierPed.position.set(sx * 0.80 * S, L.deckTopY + 0.10 * S, sz * 0.84 * S);
                const flame = makeMesh(
                    `brazier_flame_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 8, scaleX: 0.9, scaleY: 1.3, scaleZ: 0.9, seed: 40 + sx * 3 + sz }),
                    matGlow,
                    false
                );
                flame.position.set(sx * 0.80 * S, L.deckTopY + 0.24 * S, sz * 0.84 * S);
                chassisPivot.add(brazierPed, flame);
            }
        }
    }

    // 7. Giant Swinging Underbelly Bronze Mausoleum Bell & Clapper
    const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', chassisPivot, [0, L.bellPivotY, 0], {
        role: 'pendulum_bell', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-26, 26], z: [-16, 16] },
        idleMotion: { swayAmpDeg: 12, swayHz: 0.35 }
    }));
    const bellOffset = makeOffsetGroup(bellPivot, 'bell_sway_offset', {
        rot: [openAmount * 0.14, 0, openAmount * 0.06]
    });

    const bellYoke = makeMesh('bell_suspension_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.11 * S, 0.22 * S, 0.025 * S, 2, L.smooth)), matIron);
    bellYoke.position.set(0, -0.05 * S, 0);
    bellOffset.add(bellYoke);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bell_chain_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.14 * S, 0.04 * S, 0], [sgn * 0.12 * S, -0.15 * S, 0], [0.026 * S, 0.024 * S], matIron, { parent: bellOffset, embed: 0.02 * S, radialSeg: 8 });
    }

    const bellGeo = makeLatheProfile([
        [0, -0.12 * S],
        [0.20 * S, -0.12 * S],
        [0.22 * S, -0.22 * S],
        [0.25 * S, -0.46 * S],
        [0.33 * S, -0.74 * S],
        [L.rBellMouth, -0.94 * S],
        [L.rBellMouth - 0.02 * S, -0.98 * S],
        [L.rBellMouth - 0.08 * S, -0.98 * S],
        [0.24 * S, -0.72 * S],
        [0, -0.72 * S]
    ], 18);
    const bellBody = markNamedPart(makeMesh('giant_mausoleum_bell', bellGeo, matBronze));
    bellOffset.add(bellBody);

    for (const [idx, ry, rr] of [[1, -0.30 * S, 0.245 * S], [2, -0.80 * S, 0.375 * S]]) {
        const bandGeo = new THREE.TorusGeometry(rr, 0.022 * S, 6, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`bell_relief_band_${idx}`, bandGeo, matIron);
        band.position.set(0, ry, 0);
        bellOffset.add(band);
    }

    const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, -0.44 * S, 0], {
        role: 'bell_clapper', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));
    makeStrutBetween('bell_clapper_rod', [0, 0.02 * S, 0], [0, -0.52 * S, 0], [0.024 * S, 0.032 * S], matChrome, { parent: clapperPivot, embed: 0.02 * S, radialSeg: 8 });
    const clapperBall = makeMesh('bell_clapper_striker', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.004, seed: 9 }), matChrome);
    clapperBall.position.set(0, -0.54 * S, 0);
    clapperPivot.add(clapperBall);

    // 8. Four Colossal Articulated Stone Walker Legs (buildMechanicalLeg + buildTelescopingPiston)
    let sampleLegLen = 1.6;
    const legSpecs = [['l', 1, 42], ['l', 2, 138], ['r', 1, -42], ['r', 2, -138]];
    for (const [side, idx, degA] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad), cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.14 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.06 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaDrum = makeMesh(`coxa_stone_socket_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.32 * S, 0.04 * S, 2, L.smooth)), matIron);
        leg.coxaPivot.add(coxaDrum);

        makeStrutBetween(`femur_core_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.11 * S, 0.095 * S], matIron, { parent: leg.femurHost, radialSeg: 8 });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurBlock = makeMesh(
            `femur_megalith_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, leg.femurLength * 0.76, 0.035 * S, 2, L.smooth)),
            matStone
        );
        femurBlock.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.03 * S, leg.femurEndLocal[2] * 0.5);
        femurBlock.rotation.x = femurPitch;
        leg.femurHost.add(femurBlock);

        const kneeCap = makeMesh(`knee_buttress_cap_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.34 * S, 0.045 * S, 2, L.smooth, 0.88)), matTrim);
        kneeCap.position.set(0, 0.05 * S, 0.04 * S);
        const kneeBand = makeMesh(`knee_bronze_ring_${side}${idx}`, makeRoundedBox(0.35 * S, 0.09 * S, 0.36 * S, 0.02 * S, 1, 2.5), matBronze);
        kneeBand.position.set(0, 0.02 * S, 0.04 * S);
        leg.kneePivot.add(kneeCap, kneeBand);

        makeStrutBetween(`tibia_core_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.10 * S, 0.08 * S], matIron, { parent: leg.kneePivot, radialSeg: 8 });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaColumn = makeMesh(
            `tibia_stone_pillar_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, leg.tibiaLength * 0.68, 0.28 * S, 0.038 * S, 2, L.smooth, 0.90)),
            matStone
        );
        tibiaColumn.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5);
        tibiaColumn.rotation.x = -tibiaTilt;

        const mossCrust = makeMesh(
            `leg_moss_crust_${side}${idx}`,
            makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 50 + idx * 7 + (side === 'l' ? 1 : 2) }),
            matMoss
        );
        mossCrust.position.set(leg.footEndLocal[0] * 0.78, leg.footEndLocal[1] * 0.78, leg.footEndLocal[2] * 0.78 + 0.06 * S);
        mossCrust.rotation.y = (rand() - 0.5) * 0.6;

        const footPlinth = makeMesh(
            `foot_basalt_plinth_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.footH, 0.48 * S, 0.04 * S, 2, L.smooth, 0.86)),
            matTrim
        );
        footPlinth.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footToe = makeMesh(
            `foot_stone_claw_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH * 0.68, 0.18 * S, 0.025 * S, 2, L.smooth)),
            matStone
        );
        footToe.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footH * 0.14, leg.footEndLocal[2] + 0.22 * S);

        leg.kneePivot.add(tibiaColumn, mossCrust, footPlinth, footToe);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.45 - 0.12 * S, leg.femurEndLocal[2] * 0.45],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.34, leg.footEndLocal[2] * 0.34 - 0.08 * S],
            [0.045 * S, 0.026 * S],
            { cylinder: matIron, rod: matChrome }
        );
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', chassisPivot, [0, L.deckTopY + L.plinthH + 0.04 * S, frontWallZ + 0.38 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', chassisPivot, [0, L.roofTopY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('turret_muzzle', bellOffset, [0, -L.bellH - 0.14 * S, 0], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_impact']
    });

    addAutoCollider([deckSlab, naveMesh, domeMesh], {
        name: 'col_mausoleum_hull', type: 'box', parentNode: chassisPivot, layer: 'architecture'
    });
    addAutoCollider(bellBody, {
        name: 'col_mausoleum_bell', type: 'capsule', parentNode: bellPivot, axis: 'y', layer: 'mechanism'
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
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}