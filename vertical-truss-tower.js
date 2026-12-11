// Asset: vertical_truss_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Tapered Lattice Communications & Broadcast Truss Tower

export const meta = {
    id: 'vertical_truss_tower',
    name: 'Vertical Truss Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'tower', 'truss', 'lattice', 'communications', 'industrial', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_red_white', options: ['aviation_red_white', 'galvanized_steel', 'industrial_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aviation Red-White Tower',
            values: { colorway: 'aviation_red_white', accentColor: '', spireRatio: 1.0, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Mast',
            values: { colorway: 'galvanized_steel', accentColor: '', spireRatio: 0.9, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Broadcast Spire',
            values: { colorway: 'aviation_red_white', accentColor: '', spireRatio: 1.15, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Aviation Beacon',
            values: { colorway: 'galvanized_steel', accentColor: '#FF3B6B', spireRatio: 1.05, tierSegments: 5, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Hazard Truss',
            values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'communications_relay_shelter',
        'industrial_cable_gantry',
        'helipad_beacon_platform',
        'transformer_substation_unit'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_red_white', 'galvanized_steel', 'industrial_yellow'], 'aviation_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 4, 6, 5);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aviation_red_white: { primary: '#C93B4B', secondary: '#EAEFF4', steel: '#B8C4D0', dark: '#3A414A', concrete: '#7A828E', glow: '#FF3B6B' },
        galvanized_steel: { primary: '#8A99A8', secondary: '#525964', steel: '#C2CDD8', dark: '#2E333B', concrete: '#727A84', glow: '#00E5FF' },
        industrial_yellow: { primary: '#D49B2A', secondary: '#3A414A', steel: '#B8C4D0', dark: '#292E36', concrete: '#7A828E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        apronW: 9.4 * S,
        apronH: 0.55 * S,
        plinthW: 8.0 * S,
        plinthH: 1.35 * S,
        pierW: 1.35 * S,
        pierH: 0.72 * S,
        vaultW: 4.4 * S,
        vaultH: 2.55 * S,
        vaultD: 4.4 * S,
        baseHalfW: 2.95 * S,
        topHalfW: 1.15 * S,
        trussH: 19.6 * S * spireRatio,
        mastH: 4.6 * S * spireRatio,
        rLegBase: 0.16 * S,
        rLegTop: 0.11 * S,
        rGirt: 0.085 * S,
        rBrace: 0.068 * S,
        rMastBase: 0.22 * S,
        rMastTop: 0.075 * S,
        rBeacon: 0.28 * S,
        braceSep: 0.042 * S
    });

    const matConcrete = makeMat('mat_truss_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_truss_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68
    });
    const matSecondary = makeMat('mat_truss_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.58
    });
    const matSteel = makeMat('mat_truss_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_truss_dark_iron', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_truss_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_truss_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_truss_primary) matByName.mat_truss_primary.color.set(p.primary);
        if (matByName.mat_truss_secondary) matByName.mat_truss_secondary.color.set(p.secondary);
        if (matByName.mat_truss_steel) matByName.mat_truss_steel.color.set(p.steel);
        if (matByName.mat_truss_dark_iron) matByName.mat_truss_dark_iron.color.set(p.dark);
        if (matByName.mat_truss_concrete) matByName.mat_truss_concrete.color.set(p.concrete);
        if (matByName.mat_truss_beacon) {
            matByName.mat_truss_beacon.color.set(g);
            setDayEmissive(matByName.mat_truss_beacon, g, 0.38);
            setNightEmissive(matByName.mat_truss_beacon, g, 1.65);
        }
    });

    const baseGroup = makeGroup('tower_base_group');
    const shaftGroup = makeGroup('tower_shaft_group');
    animGroup.add(baseGroup, shaftGroup);

    // 1. Foundation Apron & Concrete Plinth (stepped >= 0.70m per side to prevent distant Z-fighting)
    const apron = markNamedPart(makeMesh('tower_foundation_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.10 * S, 2, 2.4), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    baseGroup.add(apron);

    const plinthY0 = L.apronH - 0.04 * S;
    const plinth = markNamedPart(makeMesh('tower_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, plinthY0 + L.plinthH * 0.5, 0);
    baseGroup.add(plinth);
    const plinthTopY = plinthY0 + L.plinthH;

    // 2. Central Base Equipment Shelter / Control Vault
    const vault = markNamedPart(makeMesh('tower_control_vault', bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW, L.vaultH, L.vaultD, 0.12 * S, 2, 2.4)), matDarkIron));
    vault.position.set(0, plinthTopY + L.vaultH * 0.5 - 0.04 * S, 0);
    baseGroup.add(vault);

    const vaultRoof = makeMesh('tower_vault_roof_cap', makeRoundedBox(L.vaultW + 0.24 * S, 0.22 * S, L.vaultD + 0.24 * S, 0.06 * S, 2, 2.4), matSteel);
    vaultRoof.position.set(0, plinthTopY + L.vaultH + 0.04 * S, 0);
    baseGroup.add(vaultRoof);

    const entryVestibule = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(1.75 * S, 2.05 * S, 0.58 * S, 0.22 * S, 0.36 * S, 0.05 * S), matSteel));
    entryVestibule.position.set(0, plinthTopY + 1.02 * S, L.vaultD * 0.5 + 0.08 * S);
    baseGroup.add(entryVestibule);

    const entryLight = makeMesh('tower_entry_beacon_bar', makeRoundedBox(0.95 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlow, false);
    entryLight.position.set(0, plinthTopY + 2.16 * S, L.vaultD * 0.5 + 0.34 * S);
    baseGroup.add(entryLight);

    // Rear HVAC cooling louver & electrical junction box (back-3/4 detail)
    const rearLouver = makeMesh('tower_vault_rear_louver', makeRecessedPanel(1.85 * S, 1.15 * S, 0.34 * S, 0.16 * S, 0.20 * S, 0.04 * S, { upAxis: '-z' }), matSteel);
    rearLouver.position.set(0, plinthTopY + 1.35 * S, -(L.vaultD * 0.5 + 0.04 * S));
    baseGroup.add(rearLouver);

    const sideJunction = makeMesh('tower_vault_junction_box', makeRoundedBox(0.42 * S, 1.25 * S, 1.05 * S, 0.06 * S, 2, 2.4), matSecondary);
    sideJunction.position.set(-(L.vaultW * 0.5 + 0.16 * S), plinthTopY + 1.15 * S, 0);
    baseGroup.add(sideJunction);

    // 512px Identification Plaque Decal
    const matPlaque = makeCanvasDecal('mat_truss_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.primary;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#EAEFF4';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RELAY TOWER 04', w * 0.5, h * 0.42, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HIGH VOLTAGE · RESTRICTED', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('tower_id_plaque', plinth, matPlaque, [2.8 * S, 0.85 * S], {
        face: '+z', offsetUV: [0, 0.05 * S], surfaceOffset: 0.020 * S, parent: baseGroup
    });

    // 3. Four Corner Footing Piers & Bolted Steel Baseplates
    const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.09 * S, 2, 2.4, 0.86);
    const plateGeo = makeRoundedBox(L.pierW * 0.78, 0.16 * S, L.pierW * 0.78, 0.04 * S, 1, 2.4);
    const boltGeo = new THREE.CylinderGeometry(0.065 * S, 0.065 * S, 0.16 * S, 6);
    const trussBaseY = plinthTopY + L.pierH - 0.06 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.baseHalfW;
            const pz = sz * L.baseHalfW;
            const pier = makeMesh(`tower_footing_pier_${tag}`, pierGeo, matConcrete);
            pier.position.set(px, plinthTopY + L.pierH * 0.5 - 0.04 * S, pz);
            baseGroup.add(pier);

            const plate = makeMesh(`tower_baseplate_${tag}`, plateGeo, matSteel);
            plate.position.set(px, trussBaseY + 0.04 * S, pz);
            baseGroup.add(plate);

            for (const bx of [-0.34, 0.34]) {
                for (const bz of [-0.34, 0.34]) {
                    const bolt = makeMesh(`tower_anchor_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'p' : 'n'}`, boltGeo, matDarkIron);
                    bolt.position.set(px + bx * S, trussBaseY + 0.14 * S, pz + bz * S);
                    baseGroup.add(bolt);
                }
            }
        }
    }
    pierGeo.dispose();
    plateGeo.dispose();
    boltGeo.dispose();

    // 4. Tapered Lattice Truss Shaft (tierSegments bays with alternating paint bands & offset X-braces)
    const evalHalfW = (t) => L.baseHalfW + (L.topHalfW - L.baseHalfW) * t;
    const evalLegRadius = (t) => L.rLegBase + (L.rLegTop - L.rLegBase) * t;
    const gussetGeo = makeRoundedBox(0.32 * S, 0.32 * S, 0.22 * S, 0.04 * S, 1, 2.4);
    const collarNodeGeo = makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.05 * S, 1, 2.4);

    for (let bi = 0; bi < L.tierSegments; bi++) {
        const t0 = bi / L.tierSegments;
        const t1 = (bi + 1) / L.tierSegments;
        const y0 = trussBaseY + L.trussH * t0;
        const y1 = trussBaseY + L.trussH * t1;
        const hw0 = evalHalfW(t0);
        const hw1 = evalHalfW(t1);
        const rL0 = evalLegRadius(t0);
        const rL1 = evalLegRadius(t1);
        const bandMat = bi % 2 === 0 ? matPrimary : matSecondary;
        const braceMat = bi % 2 === 0 ? matPrimary : matSteel;

        const c0 = [
            [-hw0, y0, hw0], [hw0, y0, hw0], [hw0, y0, -hw0], [-hw0, y0, -hw0]
        ];
        const c1 = [
            [-hw1, y1, hw1], [hw1, y1, hw1], [hw1, y1, -hw1], [-hw1, y1, -hw1]
        ];

        // 4 Main Corner Legs & Top Horizontal Girts
        for (let ci = 0; ci < 4; ci++) {
            const nextCi = (ci + 1) % 4;
            makeStrutBetween(`tower_leg_b${bi + 1}_c${ci + 1}`, c0[ci], c1[ci], [rL0, rL1], bandMat, {
                embed: 0.08 * S, radialSeg: 6, parent: shaftGroup
            });
            makeStrutBetween(`tower_girt_b${bi + 1}_s${ci + 1}`, c1[ci], c1[nextCi], L.rGirt, bandMat, {
                embed: 0.06 * S, radialSeg: 6, parent: shaftGroup
            });

            // Corner gusset collar block at top of bay
            const nodeBlock = makeMesh(`tower_node_collar_b${bi + 1}_c${ci + 1}`, collarNodeGeo, matDarkIron);
            nodeBlock.position.set(c1[ci][0], c1[ci][1], c1[ci][2]);
            shaftGroup.add(nodeBlock);
        }

        // X-Bracing on all 4 faces with explicit normal separation (+braceSep / -braceSep) for zero Z-fighting
        const faceNormals = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]];
        for (let fi = 0; fi < 4; fi++) {
            const nextFi = (fi + 1) % 4;
            const n = faceNormals[fi];
            const sepA = [n[0] * L.braceSep, 0, n[2] * L.braceSep];
            const sepB = [-n[0] * L.braceSep, 0, -n[2] * L.braceSep];

            const aStart = [c0[fi][0] + sepA[0], c0[fi][1], c0[fi][2] + sepA[2]];
            const aEnd = [c1[nextFi][0] + sepA[0], c1[nextFi][1], c1[nextFi][2] + sepA[2]];
            const bStart = [c0[nextFi][0] + sepB[0], c0[nextFi][1], c0[nextFi][2] + sepB[2]];
            const bEnd = [c1[fi][0] + sepB[0], c1[fi][1], c1[fi][2] + sepB[2]];

            makeStrutBetween(`tower_braceA_b${bi + 1}_f${fi + 1}`, aStart, aEnd, L.rBrace, braceMat, {
                embed: 0.04 * S, radialSeg: 6, parent: shaftGroup
            });
            makeStrutBetween(`tower_braceB_b${bi + 1}_f${fi + 1}`, bStart, bEnd, L.rBrace, braceMat, {
                embed: 0.04 * S, radialSeg: 6, parent: shaftGroup
            });

            // Center intersection bolted gusset plate
            const gx = (c0[fi][0] + c0[nextFi][0] + c1[fi][0] + c1[nextFi][0]) * 0.25;
            const gy = (y0 + y1) * 0.5;
            const gz = (c0[fi][2] + c0[nextFi][2] + c1[fi][2] + c1[nextFi][2]) * 0.25;
            const gusset = makeMesh(`tower_brace_gusset_b${bi + 1}_f${fi + 1}`, gussetGeo, matDarkIron);
            gusset.position.set(gx, gy, gz);
            if (fi === 1 || fi === 3) gusset.rotation.y = Math.PI * 0.5;
            shaftGroup.add(gusset);
        }
    }
    gussetGeo.dispose();
    collarNodeGeo.dispose();

    const trussTopY = trussBaseY + L.trussH;

    // 5. Central Service Ladder & Vertical Cable Tray Spine (offset to -Z inner spine for silhouette depth)
    const ladderZ0 = -0.78 * S;
    const ladderZ1 = -0.52 * S;
    for (const sx of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(`tower_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx, plinthTopY + L.vaultH, ladderZ0], [sx, trussTopY, ladderZ1], 0.045 * S, matDarkIron, {
            embed: 0.06 * S, radialSeg: 6, parent: shaftGroup
        });
    }
    const cageGeo = new THREE.TorusGeometry(0.40 * S, 0.045 * S, 6, 12);
    cageGeo.rotateX(Math.PI * 0.5);
    const hoopCount = L.tierSegments + 2;
    for (let hi = 1; hi < hoopCount; hi++) {
        const u = hi / hoopCount;
        const hy = plinthTopY + L.vaultH + (trussTopY - (plinthTopY + L.vaultH)) * u;
        const hz = ladderZ0 + (ladderZ1 - ladderZ0) * u - 0.14 * S;
        const hoop = makeMesh(`tower_ladder_cage_${hi}`, cageGeo, matSteel);
        hoop.position.set(0, hy, hz);
        shaftGroup.add(hoop);
    }
    cageGeo.dispose();

    // 6. Mid-Tower Maintenance Platform & Asymmetric Hero Microwave Relay Dish (+X)
    const midT = 0.60;
    const midY = trussBaseY + L.trussH * midT;
    const midHalfW = evalHalfW(midT);
    const midDeckW = midHalfW * 2 + 1.15 * S;

    const midDeck = markNamedPart(makeMesh('tower_mid_platform', makeRoundedBox(midDeckW, 0.24 * S, midDeckW, 0.06 * S, 2, 2.4), matSteel));
    midDeck.position.set(0, midY, 0);
    shaftGroup.add(midDeck);

    const railPostGeo = makeRoundedBox(0.08 * S, 1.05 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    const midRailHalf = midDeckW * 0.48;
    const midCorners = [
        [-midRailHalf, midY + 1.0 * S, midRailHalf],
        [midRailHalf, midY + 1.0 * S, midRailHalf],
        [midRailHalf, midY + 1.0 * S, -midRailHalf],
        [-midRailHalf, midY + 1.0 * S, -midRailHalf]
    ];
    for (let ri = 0; ri < 4; ri++) {
        const nextRi = (ri + 1) % 4;
        const post = makeMesh(`tower_mid_rail_post_${ri + 1}`, railPostGeo, matDarkIron);
        post.position.set(midCorners[ri][0], midY + 0.54 * S, midCorners[ri][2]);
        shaftGroup.add(post);
        makeStrutBetween(`tower_mid_rail_top_${ri + 1}`, midCorners[ri], midCorners[nextRi], 0.042 * S, matPrimary, {
            embed: 0.03 * S, radialSeg: 6, parent: shaftGroup
        });
    }

    // Hero Asymmetry: Side-mounted Microwave Relay Drum (+X) & Telemetry Sensor Boom (-X)
    const dishMountX = midDeckW * 0.5 + 0.42 * S;
    makeStrutBetween('tower_dish_boom', [midHalfW - 0.10 * S, midY + 0.55 * S, 0.35 * S], [dishMountX, midY + 0.55 * S, 0.35 * S], 0.095 * S, matDarkIron, {
        embed: 0.08 * S, radialSeg: 6, parent: shaftGroup
    });
    const dishGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0.02 * S], [0.85 * S, 0.18 * S], [0.92 * S, 0.48 * S],
        [0.84 * S, 0.50 * S], [0.76 * S, 0.24 * S], [0.16 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    dishGeo.rotateX(Math.PI * 0.5);
    const mwDish = markNamedPart(makeMesh('tower_microwave_dish', dishGeo, matSecondary));
    mwDish.position.set(dishMountX + 0.08 * S, midY + 0.55 * S, 0.42 * S);
    mwDish.rotation.y = 0.32;
    shaftGroup.add(mwDish);
    dishGeo.dispose();

    const radome = makeMesh('tower_microwave_radome', new THREE.SphereGeometry(0.22 * S, 10, 8), matGlass, false);
    radome.position.set(dishMountX + 0.22 * S, midY + 0.55 * S, 0.84 * S);
    shaftGroup.add(radome);

    makeStrutBetween('tower_sensor_boom', [-(midHalfW - 0.10 * S), midY + 0.65 * S, -0.25 * S], [-(midDeckW * 0.5 + 0.85 * S), midY + 0.85 * S, -0.25 * S], 0.06 * S, matSteel, {
        embed: 0.06 * S, radialSeg: 6, parent: shaftGroup
    });
    const sensorPod = makeMesh('tower_anemometer_pod', makeRoundedBox(0.32 * S, 0.45 * S, 0.32 * S, 0.06 * S, 1, 2.4), matPrimary);
    sensorPod.position.set(-(midDeckW * 0.5 + 0.85 * S), midY + 0.96 * S, -0.25 * S);
    shaftGroup.add(sensorPod);

    // 7. Upper Crown Equipment Deck (Top-Down Polish)
    const crownW = L.topHalfW * 2 + 1.45 * S;
    const crownDeck = markNamedPart(makeMesh('tower_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.34 * S, crownW, 0.08 * S, 2, 2.45)), matSteel));
    crownDeck.position.set(0, trussTopY + 0.10 * S, 0);
    shaftGroup.add(crownDeck);

    const crownTrim = makeMesh('tower_crown_trim', makeRoundedBox(crownW + 0.24 * S, 0.18 * S, crownW + 0.24 * S, 0.05 * S, 2, 2.4), matPrimary);
    crownTrim.position.set(0, trussTopY - 0.06 * S, 0);
    shaftGroup.add(crownTrim);

    const crownRailHalf = crownW * 0.47;
    const crownCorners = [
        [-crownRailHalf, trussTopY + 1.18 * S, crownRailHalf],
        [crownRailHalf, trussTopY + 1.18 * S, crownRailHalf],
        [crownRailHalf, trussTopY + 1.18 * S, -crownRailHalf],
        [-crownRailHalf, trussTopY + 1.18 * S, -crownRailHalf]
    ];
    for (let ci = 0; ci < 4; ci++) {
        const nextCi = (ci + 1) % 4;
        const post = makeMesh(`tower_crown_rail_post_${ci + 1}`, railPostGeo, matDarkIron);
        post.position.set(crownCorners[ci][0], trussTopY + 0.72 * S, crownCorners[ci][2]);
        shaftGroup.add(post);
        makeStrutBetween(`tower_crown_rail_top_${ci + 1}`, crownCorners[ci], crownCorners[nextCi], 0.042 * S, matSecondary, {
            embed: 0.03 * S, radialSeg: 6, parent: shaftGroup
        });
    }
    railPostGeo.dispose();

    // Rooftop Transmitter Cabinets & Corner Aviation Marker Lights
    const cabA = makeMesh('tower_crown_cabinet_l', makeRoundedBox(0.75 * S, 0.92 * S, 0.62 * S, 0.06 * S, 2, 2.4), matDarkIron);
    cabA.position.set(0.88 * S, trussTopY + 0.68 * S, -0.78 * S);
    const cabB = makeMesh('tower_crown_cabinet_r', makeRoundedBox(0.68 * S, 0.78 * S, 0.58 * S, 0.06 * S, 2, 2.4), matSecondary);
    cabB.position.set(-0.88 * S, trussTopY + 0.61 * S, 0.78 * S);
    shaftGroup.add(cabA, cabB);

    const strobeGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const strobe = makeMesh(`tower_crown_strobe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strobeGeo, matGlow, false);
            strobe.position.set(sx * crownRailHalf, trussTopY + 1.28 * S, sz * crownRailHalf);
            shaftGroup.add(strobe);
        }
    }
    strobeGeo.dispose();

    // 8. Top Broadcast Antenna Mast, Helical Cable Wrap & Aviation Spire Beacon
    const mastBaseY = trussTopY + 0.20 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBase * 1.45, 0],
        [L.rMastBase * 1.35, 0.45 * S],
        [L.rMastBase, 0.55 * S],
        [L.rMastBase * 0.76, L.mastH * 0.52],
        [L.rMastTop, L.mastH],
        [0, L.mastH]
    ], 12);
    const mast = markNamedPart(makeMesh('tower_antenna_mast', mastGeo, matSteel));
    mast.position.set(0, mastBaseY, 0);
    shaftGroup.add(mast);
    mastGeo.dispose();

    const helixGeo = wrapRibbonOnSurface(
        (y, t) => (L.rMastBase * (1 - 0.55 * t)) + 0.04 * S,
        mastBaseY + 0.65 * S,
        mastBaseY + L.mastH * 0.78,
        { turns: 2.5, samples: 26, thickness: 0.045 * S, width: 0.08 * S, embed: 0.01 * S }
    );
    shaftGroup.add(makeMesh('tower_mast_cable_helix', helixGeo, matDarkIron));
    helixGeo.dispose();

    // 3 Directional Dipole Antenna Panels around the upper mast
    const panelGeo = makeRoundedBox(0.28 * S, 1.35 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (let ai = 0; ai < 3; ai++) {
        const ang = (ai * Math.PI * 2) / 3 + Math.PI / 6;
        const px = Math.sin(ang) * 0.46 * S;
        const pz = Math.cos(ang) * 0.46 * S;
        const py = mastBaseY + L.mastH * 0.56;
        makeStrutBetween(`tower_dipole_arm_${ai + 1}`, [0, py, 0], [px, py, pz], 0.038 * S, matDarkIron, {
            embed: 0.03 * S, radialSeg: 6, parent: shaftGroup
        });
        const panel = makeMesh(`tower_dipole_panel_${ai + 1}`, panelGeo, matSecondary);
        panel.position.set(px, py, pz);
        panel.rotation.y = ang;
        shaftGroup.add(panel);
    }
    panelGeo.dispose();

    const spireTipY = mastBaseY + L.mastH;
    const beaconCollar = makeMesh('tower_beacon_collar', makeRoundedBox(0.52 * S, 0.22 * S, 0.52 * S, 0.05 * S, 1, 2.4), matDarkIron);
    beaconCollar.position.set(0, spireTipY - 0.05 * S, 0);
    const beaconBulb = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false));
    beaconBulb.position.set(0, spireTipY + L.rBeacon + 0.04 * S, 0);
    const arrestor = makeMesh('tower_lightning_rod', new THREE.CylinderGeometry(0.018 * S, 0.042 * S, 1.15 * S, 6), matSteel);
    arrestor.position.set(0, spireTipY + L.rBeacon * 2 + 0.55 * S, 0);
    shaftGroup.add(beaconCollar, beaconBulb, arrestor);

    // 9. Optional Base Uplight Floodlights (hasFloodlights structure knob)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.52 * S, 0.78 * S, 0.52 * S, 0.07 * S, 2, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const stanchion = makeMesh(`tower_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matDarkIron);
            placeOnPlinth(stanchion, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            baseGroup.add(stanchion);

            const lens = makeMesh(`tower_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(stanchion.position.x, stanchion.position.y + 0.44 * S, stanchion.position.z);
            baseGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 10. Mandatory Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.vaultD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + L.rBeacon * 2 + 1.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, midY + 0.14 * S, midRailHalf - 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_truss_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_truss_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}