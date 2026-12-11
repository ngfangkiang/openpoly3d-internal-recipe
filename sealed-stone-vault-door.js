// Asset: sealed_stone_vault_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.0m Locked

export const meta = {
    id: 'sealed_stone_vault_door',
    name: 'Sealed Stone Vault Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'vault_lock_wheel', 'tiling_wall'],
    sceneTags: ['dungeon', 'vault', 'stone', 'door', 'modular', 'ancient', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_vault', options: ['obsidian_vault', 'ancient_sandstone', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'keystone_battlement', options: ['flat_lintel', 'keystone_battlement', 'horned_crest'] },
        hasSealWheel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sealed Obsidian Vault',
            values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 3.0, topTrimStyle: 'keystone_battlement', hasSealWheel: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Portal',
            values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_lintel', hasSealWheel: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Sandstone Vault',
            values: { colorway: 'ancient_sandstone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'horned_crest', hasSealWheel: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Rune Seal Night',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'horned_crest', hasSealWheel: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Crypt Breach',
            values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'keystone_battlement', hasSealWheel: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall_2m', 'arcane_rune_pedestal', 'iron_treasure_strongbox', 'crypt_brazier_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_vault', 'ancient_sandstone', 'mossy_crypt'], 'obsidian_vault');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_lintel', 'keystone_battlement', 'horned_crest'], 'keystone_battlement');
    const hasSealWheel = options.hasSealWheel !== undefined ? Boolean(options.hasSealWheel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSealWheel, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_vault: {
            stone: '#606875', trim: '#434A56', doorStone: '#535B68',
            iron: '#323842', brass: '#D4A24C', rune: '#00E5FF'
        },
        ancient_sandstone: {
            stone: '#C6AA7E', trim: '#927855', doorStone: '#B3966A',
            iron: '#3E3A36', brass: '#DFA94B', rune: '#FF9E2C'
        },
        mossy_crypt: {
            stone: '#5B6A60', trim: '#3F4C44', doorStone: '#4D5C53',
            iron: '#2E343B', brass: '#C29A52', rune: '#56E39F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_vault;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.24,
        doorH: 2.04,
        leafD: 0.092,
        rWheel: 0.24,
        rHub: 0.095,
        rRivet: 0.016,
        rBolt: 0.022,
        hasSealWheel,
        topTrimStyle
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = (L.doorW - 0.08) * 0.5;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.55);

    const matStone = makeMat('mat_vault_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_vault_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDoorStone = makeMat('mat_vault_door_stone', 'stone_mineral', {
        color: pal.doorStone, roughness: 0.86, metalness: 0.03,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_vault_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_vault_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_vault_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
            ctx.lineTo(cx + Math.cos(a) * r * 0.80, cy + Math.sin(a) * r * 0.80);
            ctx.stroke();
        }

        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.24, cy);
        ctx.lineTo(cx, cy + r * 0.34);
        ctx.lineTo(cx - r * 0.24, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.42,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_vault;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_vault_stone) matByName.mat_vault_stone.color.set(p.stone);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
        if (matByName.mat_vault_door_stone) matByName.mat_vault_door_stone.color.set(p.doorStone);
        if (matByName.mat_vault_iron) matByName.mat_vault_iron.color.set(p.iron);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_rune) {
            matByName.mat_vault_rune.color.set(r);
            setDayEmissive(matByName.mat_vault_rune, r, 0.35);
            setNightEmissive(matByName.mat_vault_rune, r, 1.6);
        }
        if (matByName.mat_vault_seal_decal) {
            setDayEmissive(matByName.mat_vault_seal_decal, r, 0.3);
            setNightEmissive(matByName.mat_vault_seal_decal, r, 1.45);
        }
    });

    // --- 1. Primary 2.000m Seamless Modular Frame (Piers, Header, Cornice, Vestibule) ---
    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.048, 0.014, 2, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.14, L.wallD + 0.072, 0.014, 2, smoothVal));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, L.wallD + 0.092, 0.012, 1, smoothVal));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`vault_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`vault_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.075);
        const pilaster = markNamedPart(makeMesh(`vault_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`vault_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(pilasterX, L.doorH + 0.14, 0);
        animGroup.add(cap);

        const wardPlaque = makeMesh(`vault_ward_plaque_${tag}`, makeRoundedBox(0.088, 0.24, 0.026, 0.008, 1, 2.6), matIron);
        wardPlaque.position.set(pilasterX, 1.38, L.wallD * 0.5 + 0.044);
        animGroup.add(wardPlaque);

        const wardRune = makeMesh(`vault_ward_rune_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.032, 0)), matRune, false);
        wardRune.scale.set(0.75, 1.55, 0.55);
        wardRune.position.set(pilasterX, 1.38, L.wallD * 0.5 + 0.058);
        animGroup.add(wardRune);

        const rearBracket = makeMesh(`vault_rear_buttress_${tag}`, makeRoundedBox(0.11, L.doorH * 0.72, 0.068, 0.012, 1, 2.5), matTrim);
        rearBracket.position.set(pilasterX, L.doorH * 0.36, -L.wallD * 0.5 - 0.024);
        animGroup.add(rearBracket);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'vault_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBar = makeMesh('vault_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18, 0.14, L.wallD + 0.064, 0.012, 1, smoothVal)), matTrim);
    lintelBar.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelBar);

    const cornice = markNamedPart(makeMesh(
        'vault_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.17], [0.14, 0.17], [0.095, -0.15], [-0.095, -0.15]],
        L.wallD + 0.10, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('vault_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.10, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.doorH + 0.11, L.wallD * 0.5 + 0.056], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreBezel = makeMesh('vault_core_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.028, 0.01, 1, 2.5)), matBrass);
    corePivot.add(coreBezel);
    const coreCrystal = makeMesh('vault_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.046, 0)), matRune, false);
    coreCrystal.scale.set(0.82, 1.35, 0.58);
    coreCrystal.position.set(0, 0, 0.016);
    corePivot.add(coreCrystal);

    // Top trim structural variants (all strictly inset inside |x| <= 0.96m)
    if (L.topTrimStyle === 'keystone_battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.16, L.wallD + 0.04, 0.012, 1, 2.6));
        for (const [mi, mx] of [[-0.72], [-0.26], [0.26], [0.72]].map((v, idx) => [idx + 1, v[0]])) {
            const merlon = makeMesh(`vault_merlon_${mi}`, merlonGeo, matTrim);
            merlon.position.set(mx, L.wallH + 0.072, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else if (L.topTrimStyle === 'horned_crest') {
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.36, 0], [0.36, 0], [0.24, 0.22], [0, 0.30], [-0.24, 0.22]],
            L.wallD * 0.72, 0.014, { axis: 'z', cornerRadius: 0.012 }
        ));
        const crest = markNamedPart(makeMesh('vault_horned_crest', crestGeo, matTrim));
        crest.position.set(0, L.wallH - 0.01, 0);
        animGroup.add(crest);
        crestGeo.dispose();

        const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08, 0], [0.08, 0], [0.04, 0.24], [-0.06, 0.20]],
            0.14, 0.012, { axis: 'z', cornerRadius: 0.01 }
        ));
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`vault_crest_finial_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
            horn.position.set(sgn * 0.68, L.wallH - 0.01, 0);
            horn.rotation.z = -sgn * 0.16;
            animGroup.add(horn);
        }
        hornGeo.dispose();
    }

    // Subtle ashlar relief blocks inboard of x = ±0.85m (front & back 3/4 detail)
    const ashlarSpecs = [
        [-0.81, 0.78, L.wallD * 0.5 + 0.008], [0.80, 1.12, L.wallD * 0.5 + 0.008],
        [-0.80, 1.88, L.wallD * 0.5 + 0.008], [0.81, 2.24, L.wallD * 0.5 + 0.008],
        [-0.80, 0.96, -L.wallD * 0.5 - 0.008], [0.81, 1.66, -L.wallD * 0.5 - 0.008],
        [0.0, L.doorH + headerH * 0.62, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`vault_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    // Recessed threshold vestibule (eliminates blind sealed door when open)
    const vestibule = markNamedPart(makeMesh(
        'vault_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.01, 0.24, 0.065, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSlab = makeMesh('vault_threshold_step', makeRoundedBox(L.doorW + 0.08, 0.042, L.wallD + 0.08, 0.010, 1, 2.6), matTrim);
    thresholdSlab.position.set(0, 0.021, 0.01);
    animGroup.add(thresholdSlab);

    // --- 2. Articulated Double Stone Vault Doors (Zeroed Rest Pose + Offset Sink) ---
    const hingeZ = L.wallD * 0.5 - 0.036;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.036, 0, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.5 - 0.036, 0, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.48, 0] });

    const leafGeo = makeRoundedBox(leafW - 0.006, L.doorH - 0.06, L.leafD, 0.014, 2, 2.55);
    const cofferGeo = makeRecessedPanel(leafW * 0.72, 0.64, 0.032, 0.048, 0.020, 0.007);
    const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.076, L.leafD + 0.026, 0.008, 1, 2.7));
    const barrelGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.16, 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.80, 0.056, 0.028, 0.006, 1, 2.6));

    const doorConfigs = [
        { tag: 'l', dir: 1, host: doorLOff },
        { tag: 'r', dir: -1, host: doorROff }
    ];
    for (const cfg of doorConfigs) {
        const cx = cfg.dir * (leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`vault_door_leaf_${cfg.tag}`, leafGeo, matDoorStone));
        leaf.position.set(cx, L.doorH * 0.5 + 0.01, 0);
        cfg.host.add(leaf);

        for (const [ci, cy] of [[1, 0.58], [2, 1.46]]) {
            const coffer = makeMesh(`vault_door_coffer_${cfg.tag}_${ci}`, cofferGeo, matTrim);
            coffer.position.set(cx, cy, L.leafD * 0.5 + 0.006);
            cfg.host.add(coffer);
        }

        for (const [bi, by] of [[1, 0.24], [2, 1.02], [3, 1.80]]) {
            const strap = makeMesh(`vault_door_strap_${cfg.tag}_${bi}`, ironStrapGeo, matIron);
            strap.position.set(cx, by, 0);
            cfg.host.add(strap);

            for (const [ri, rxFrac] of [[1, 0.22], [2, 0.78]]) {
                const rivet = makeMesh(`vault_rivet_${cfg.tag}_${bi}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(cfg.dir * (leafW * rxFrac), by, L.leafD * 0.5 + 0.015);
                cfg.host.add(rivet);
            }
        }

        for (const [hi, hy] of [[1, 0.44], [2, 1.60]]) {
            const barrel = makeMesh(`vault_hinge_barrel_${cfg.tag}_${hi}`, barrelGeo, matIron);
            barrel.position.set(-cfg.dir * 0.012, hy, 0.022);
            cfg.host.add(barrel);
        }

        // Back-face bracing for back-3/4 and open-door views
        for (const [ri, ry] of [[1, 0.62], [2, 1.42]]) {
            const brace = makeMesh(`vault_rear_brace_${cfg.tag}_${ri}`, rearBraceGeo, matIron);
            brace.position.set(cx, ry, -L.leafD * 0.5 - 0.010);
            cfg.host.add(brace);
        }

        // Chunky pull ring on non-wheel side (or both when wheel disabled)
        if (!L.hasSealWheel || cfg.tag === 'r') {
            const pullBase = makeMesh(`vault_pull_plate_${cfg.tag}`, makeRoundedBox(0.08, 0.09, 0.024, 0.008, 1, 2.5), matBrass);
            pullBase.position.set(cfg.dir * (leafW * 0.78), 1.02, L.leafD * 0.5 + 0.018);
            cfg.host.add(pullBase);
            const pullRing = makeMesh(`vault_pull_ring_${cfg.tag}`, new THREE.TorusGeometry(0.052, 0.012, 6, 12), matBrass);
            pullRing.position.set(cfg.dir * (leafW * 0.78), 0.96, L.leafD * 0.5 + 0.036);
            cfg.host.add(pullRing);
        }
    }
    leafGeo.dispose();
    cofferGeo.dispose();
    ironStrapGeo.dispose();
    barrelGeo.dispose();
    rivetGeo.dispose();
    rearBraceGeo.dispose();

    // --- 3. Mechanical Locking Wheel & Radial Deadbolts (Structural Toggle) ---
    if (L.hasSealWheel) {
        const wheelPivot = markNamedPart(mountPivotAtLocal('seal_wheel_pivot', doorLOff, [leafW - 0.01, 1.02, L.leafD * 0.5 + 0.044], {
            role: 'vault_lock_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
        }));
        const wheelSpinOff = makeOffsetGroup(wheelPivot, 'seal_wheel_spin_offset', { rot: [0, 0, openAmount * Math.PI * 1.25] });

        const hubGeo = makeLatheProfile([
            [0, -0.045], [L.rHub, -0.045], [L.rHub * 1.06, -0.015],
            [L.rHub * 0.92, 0.026], [L.rHub * 0.84, 0.036], [0, 0.036]
        ], 18);
        hubGeo.rotateX(Math.PI * 0.5);
        const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matBrass));
        wheelSpinOff.add(wheelHub);
        hubGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.028, 10, 24);
        const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', rimGeo, matIron));
        wheelRim.position.set(0, 0, 0.018);
        wheelSpinOff.add(wheelRim);
        rimGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `vault_wheel_spoke_${i + 1}`,
                [c * (L.rHub * 0.72), s * (L.rHub * 0.72), 0.014],
                [c * (L.rWheel + 0.008), s * (L.rWheel + 0.008), 0.018],
                [0.016, 0.014], matBrass, { embed: 0.014, radialSeg: 8, parent: wheelSpinOff }
            );
            const knob = makeMesh(`vault_wheel_grip_${i + 1}`, new THREE.SphereGeometry(0.024, 8, 6), matBrass);
            knob.position.set(c * (L.rWheel + 0.030), s * (L.rWheel + 0.030), 0.018);
            wheelSpinOff.add(knob);
        }

        // Circular arcane seal decal on the flat hub cap
        mountSurfaceDecal('vault_seal_medallion', wheelHub, matSealDecal, [L.rHub * 1.48, L.rHub * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: wheelSpinOff
        });

        // Radial locking deadbolts on the left door face (retract smoothly as openAmount increases)
        const boltRetract = openAmount * 0.065;
        const boltDirs = [
            { tag: 'top', pA: [leafW - 0.01, 1.02 + L.rWheel * 0.65, L.leafD * 0.5 + 0.024], pB: [leafW - 0.01, 1.94 - boltRetract, L.leafD * 0.5 + 0.024] },
            { tag: 'bot', pA: [leafW - 0.01, 1.02 - L.rWheel * 0.65, L.leafD * 0.5 + 0.024], pB: [leafW - 0.01, 0.14 + boltRetract, L.leafD * 0.5 + 0.024] },
            { tag: 'left', pA: [leafW - L.rWheel * 0.72, 1.02, L.leafD * 0.5 + 0.024], pB: [0.04 + boltRetract, 1.02, L.leafD * 0.5 + 0.024] }
        ];
        for (const bd of boltDirs) {
            makeStrutBetween(`vault_deadbolt_${bd.tag}`, bd.pA, bd.pB, [L.rBolt, L.rBolt], matIron, {
                embed: 0.012, radialSeg: 8, parent: doorLOff
            });
        }
    }

    // --- 4. Standard Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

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