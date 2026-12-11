// Asset: arena_boss_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Monumental 2m modular boss arena gate with twin swinging doors, recessed vestibule, crest medallion, and wall braziers.

export const meta = {
    id: 'arena_boss_gate',
    name: 'Arena Boss Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'boss_arena_entry'],
    sceneTags: ['arena', 'boss', 'gate', 'dungeon', 'modular', 'arch', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_arena', options: ['obsidian_arena', 'colosseum_sand', 'iron_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spiked_crown', options: ['spiked_crown', 'battlement', 'horned_crest'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Boss Gate',
            values: { colorway: 'obsidian_arena', accentColor: '', wallHeight: 3.2, topTrimStyle: 'spiked_crown', hasBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Battlement Gate',
            values: { colorway: 'obsidian_arena', accentColor: '', wallHeight: 2.8, topTrimStyle: 'battlement', hasBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Horned Colosseum',
            values: { colorway: 'colosseum_sand', accentColor: '', wallHeight: 3.8, topTrimStyle: 'horned_crest', hasBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Boss Night',
            values: { colorway: 'obsidian_arena', accentColor: '#FF3B6B', wallHeight: 3.2, topTrimStyle: 'horned_crest', hasBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Iron Citadel Open',
            values: { colorway: 'iron_citadel', accentColor: '#00E5FF', wallHeight: 3.4, topTrimStyle: 'battlement', hasBraziers: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_wall', 'boss_arena_brazier_pillar', 'spiked_portcullis_gate', 'arena_champion_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_arena', 'colosseum_sand', 'iron_citadel'], 'obsidian_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.8, 3.2);
    const topTrimStyle = pick(options.topTrimStyle, ['spiked_crown', 'battlement', 'horned_crest'], 'spiked_crown');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_arena: { stone: '#545B68', trim: '#3B414D', wood: '#5A3822', iron: '#2F353F', brass: '#D4A24C', flame: '#FF9E2C' },
        colosseum_sand: { stone: '#C4A67C', trim: '#8F7350', wood: '#6E4726', iron: '#3A3E46', brass: '#D8A84E', flame: '#FF8424' },
        iron_citadel: { stone: '#687382', trim: '#464F5C', wood: '#4A3628', iron: '#343C47', brass: '#B8C4D0', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_arena;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.18,
        doorH: 2.12,
        sidePierW: (2.0 - 1.18) * 0.5,
        leafGap: 0.016,
        hingeInset: 0.03,
        doorThick: 0.074,
        pilasterW: 0.15,
        pilasterD: 0.36 + 0.068,
        crestY: 2.12 + 0.14
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arena_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matBossCrest = makeCanvasDecal('mat_boss_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#2A2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.44, cy - rOuter * 0.12);
        ctx.lineTo(cx + rOuter * 0.28, cy + rOuter * 0.52);
        ctx.lineTo(cx, cy + rOuter * 0.66);
        ctx.lineTo(cx - rOuter * 0.28, cy + rOuter * 0.52);
        ctx.lineTo(cx - rOuter * 0.44, cy - rOuter * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2A2F38';
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.22, cy - rOuter * 0.06);
        ctx.lineTo(cx - rOuter * 0.06, cy - rOuter * 0.02);
        ctx.lineTo(cx - rOuter * 0.14, cy + rOuter * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx + rOuter * 0.22, cy - rOuter * 0.06);
        ctx.lineTo(cx + rOuter * 0.06, cy - rOuter * 0.02);
        ctx.lineTo(cx + rOuter * 0.14, cy + rOuter * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.26, rOuter * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_arena;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_arena_flame) {
            matByName.mat_arena_flame.color.set(f);
            setDayEmissive(matByName.mat_arena_flame, f, 0.35);
            setNightEmissive(matByName.mat_arena_flame, f, 1.65);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.048, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.doorH + 0.14, L.pilasterD, 0.014, 1, 2.6));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.10, L.pilasterD + 0.028, 0.012, 1, 2.6));
    const buttressGeo = makeBeveledExtrude(
        [[-0.08, 0], [0.08, 0], [0.055, 1.35], [-0.055, 1.35]],
        0.10, 0.010, { axis: 'z', cornerRadius: 0.010 }
    );
    const runeStripGeo = makeRoundedBox(0.028, 0.56, 0.018, 0.005, 1, 2.5);

    const pierNodesL = [];
    const pierNodesR = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + L.pilasterW * 0.5 + 0.004);
        const pilaster = markNamedPart(makeMesh(`gate_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(pilasterX, L.doorH + 0.19, 0);
        animGroup.add(cap);

        const runeStrip = makeMesh(`pilaster_rune_${tag}`, runeStripGeo, matFlame, false);
        runeStrip.position.set(pilasterX, 1.18, L.pilasterD * 0.5 + 0.006);
        animGroup.add(runeStrip);

        const rearButtress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim);
        rearButtress.position.set(sgn * 0.82, 0.44, -L.wallD * 0.5 - 0.032);
        animGroup.add(rearButtress);

        const lockBracket = makeMesh(`rear_lock_bracket_${tag}`, makeRoundedBox(0.075, 0.14, 0.06, 0.008, 1, 2.6), matIron);
        lockBracket.position.set(pilasterX, 1.06, -L.pilasterD * 0.5 - 0.02);
        animGroup.add(lockBracket);

        if (sgn < 0) pierNodesL.push(pier, dado, pilaster);
        else pierNodesR.push(pier, dado, pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();
    buttressGeo.dispose();
    runeStripGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD - 0.016, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceBand = makeMesh(
        'wall_cornice_iron_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.048, L.wallD + 0.104, 0.008, 1, 2.6)),
        matIron
    );
    corniceBand.position.set(0, L.wallH - L.corniceH + 0.024, 0);
    animGroup.add(corniceBand);

    const archBrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.64, -0.06], [0.64, -0.06], [0.58, 0.16], [0.0, 0.28], [-0.58, 0.16]],
        L.wallD + 0.076, 0.012, { axis: 'z', cornerRadius: 0.014 }
    ));
    const archBrow = markNamedPart(makeMesh('gate_arch_brow', archBrowGeo, matTrim));
    archBrow.position.set(0, L.doorH + 0.06, 0);
    animGroup.add(archBrow);
    archBrowGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.17, 0.22], [0.17, 0.22], [0.12, -0.18], [-0.12, -0.18]],
        L.wallD + 0.112, 0.014, { axis: 'z', cornerRadius: 0.014 }
    ));
    const keystone = markNamedPart(makeMesh('gate_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.crestY, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rCap = 0.125;
    const medallionGeo = makeLatheProfile(
        [[0, 0], [rCap, 0], [rCap, 0.022], [rCap * 0.90, 0.032], [0, 0.032]],
        16
    );
    medallionGeo.rotateX(Math.PI * 0.5);
    const crestMedallion = markNamedPart(makeMesh('gate_boss_medallion', medallionGeo, matBrass));
    crestMedallion.position.set(0, L.crestY + 0.02, (L.wallD + 0.112) * 0.5 - 0.004);
    animGroup.add(crestMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('boss_crest_emblem', crestMedallion, matBossCrest, [rCap * 1.66, rCap * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crestY + 0.19, (L.wallD + 0.112) * 0.5 + 0.012], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
    coreGemGeo.scale(0.85, 1.35, 0.75);
    const coreGem = markNamedPart(makeMesh('boss_seal_crystal', coreGemGeo, matFlame, false));
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const ashlarSpecs = [
        [-0.82, 0.88, L.wallD * 0.5 + 0.008],
        [0.80, 1.26, L.wallD * 0.5 + 0.008],
        [-0.81, 2.22, L.wallD * 0.5 + 0.008],
        [0.81, 2.38, L.wallD * 0.5 + 0.008],
        [-0.79, 1.98, -L.wallD * 0.5 - 0.008],
        [0.79, 2.18, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.12, 0.024, 0.006, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.008, 0.24, 0.055, 0.19, 0.010),
        matTrim
    ));
    vestibule.position.set(0, (L.doorH - 0.008) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const leafW = (L.doorW - L.hingeInset * 2 - L.leafGap) * 0.5;
    const leafH = L.doorH - 0.05;
    const doorZ = L.wallD * 0.5 - 0.04;
    const rRing = 0.058;
    const rStud = 0.016;

    const leafGeo = makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5);
    const cofferGeo = makeRecessedPanel(leafW * 0.72, leafH * 0.34, 0.036, 0.036, 0.022, 0.006);
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.94, 0.072, L.doorThick + 0.024, 0.008, 1, 2.8));
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 8);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 6, 14);
    const escutcheonGeo = makeRoundedBox(0.088, 0.11, 0.024, 0.010, 1, 2.6);
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    const sealBarGeo = makeRoundedBox(0.024, leafH * 0.62, 0.018, 0.005, 1, 2.5);

    const doorSides = [
        { tag: 'l', hingeX: -L.doorW * 0.5 + L.hingeInset, dirX: 1, lim: [-105, 0], rotY: -openAmount * 1.55 },
        { tag: 'r', hingeX: L.doorW * 0.5 - L.hingeInset, dirX: -1, lim: [0, 105], rotY: openAmount * 1.55 }
    ];
    for (const ds of doorSides) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${ds.tag}_pivot`, animGroup, [ds.hingeX, 0, doorZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: ds.lim }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${ds.tag}_offset`, { rot: [0, ds.rotY, 0] });
        const midX = ds.dirX * (leafW * 0.5);

        const leaf = markNamedPart(makeMesh(`gate_door_leaf_${ds.tag}`, leafGeo, matWood));
        leaf.position.set(midX, leafH * 0.5 + 0.02, 0);
        dOff.add(leaf);

        for (const [ci, cy] of [[1, 0.62], [2, 1.50]]) {
            const coffer = makeMesh(`door_coffer_${ds.tag}_${ci}`, cofferGeo, matWood);
            coffer.position.set(midX, cy, L.doorThick * 0.5 + 0.002);
            dOff.add(coffer);
        }

        for (const [bi, by] of [[1, 0.24], [2, 1.06], [3, 1.88]]) {
            const band = makeMesh(`door_iron_band_${ds.tag}_${bi}`, bandGeo, matIron);
            band.position.set(midX, by, 0);
            dOff.add(band);

            for (const [si, frac] of [[1, 0.22], [2, 0.78]]) {
                const stud = makeMesh(`door_stud_${ds.tag}_${bi}_${si}`, studGeo, matBrass);
                stud.position.set(ds.dirX * (leafW * frac), by, (L.doorThick + 0.024) * 0.5 + 0.004);
                dOff.add(stud);
            }
        }

        for (const [ki, ky] of [[1, 0.42], [2, 1.68]]) {
            const knuckle = makeMesh(`door_hinge_knuckle_${ds.tag}_${ki}`, knuckleGeo, matIron);
            knuckle.position.set(0, ky, 0);
            dOff.add(knuckle);
        }

        const escutcheon = makeMesh(`door_knocker_plate_${ds.tag}`, escutcheonGeo, matBrass);
        escutcheon.position.set(ds.dirX * (leafW * 0.76), 1.06, L.doorThick * 0.5 + 0.012);
        dOff.add(escutcheon);

        const ring = makeMesh(`door_knocker_ring_${ds.tag}`, ringGeo, matBrass);
        ring.position.set(ds.dirX * (leafW * 0.76), 0.99, L.doorThick * 0.5 + 0.028);
        dOff.add(ring);

        const sealBar = makeMesh(`door_rune_inlay_${ds.tag}`, sealBarGeo, matFlame, false);
        sealBar.position.set(ds.dirX * (leafW * 0.90), 1.06, L.doorThick * 0.5 + 0.008);
        dOff.add(sealBar);

        const rearBrace = makeMesh(`door_rear_brace_${ds.tag}`, makeRoundedBox(leafW * 0.86, 0.068, 0.026, 0.006, 1, 2.6), matIron);
        rearBrace.position.set(midX, 1.06, -L.doorThick * 0.5 - 0.010);
        rearBrace.rotation.z = ds.dirX * 0.42;
        dOff.add(rearBrace);
    }
    leafGeo.dispose();
    cofferGeo.dispose();
    bandGeo.dispose();
    knuckleGeo.dispose();
    ringGeo.dispose();
    escutcheonGeo.dispose();
    studGeo.dispose();
    sealBarGeo.dispose();

    const topY = L.wallH;
    if (topTrimStyle === 'spiked_crown') {
        const pedGeo = makeRoundedBox(0.16, 0.12, 0.24, 0.012, 1, 2.6);
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.056, 0.34, 6));
        for (const [idx, sx] of [-0.80, -0.40, 0.0, 0.40, 0.80].entries()) {
            const ped = makeMesh(`crown_pedestal_${idx + 1}`, pedGeo, matTrim);
            ped.position.set(sx, topY + 0.05, 0);
            const hScale = sx === 0 ? 1.35 : (Math.abs(sx) < 0.5 ? 1.12 : 0.92);
            const spike = makeMesh(`crown_spike_${idx + 1}`, spikeGeo, matIron);
            spike.scale.set(1, hScale, 1);
            spike.position.set(sx, topY + 0.10 + 0.17 * hScale, 0);
            animGroup.add(ped, spike);
        }
        pedGeo.dispose();
        spikeGeo.dispose();
    } else if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.34, L.wallD + 0.04, 0.014, 1, 2.6));
        const copingGeo = makeRoundedBox(0.50, 0.07, L.wallD + 0.07, 0.010, 1, 2.6);
        for (const [idx, mx] of [-0.68, 0.0, 0.68].entries()) {
            const merlon = makeMesh(`battlement_merlon_${idx + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, topY + 0.16, 0);
            const coping = makeMesh(`battlement_coping_${idx + 1}`, copingGeo, matTrim);
            coping.position.set(mx, topY + 0.35, 0);
            animGroup.add(merlon, coping);
        }
        merlonGeo.dispose();
        copingGeo.dispose();
    } else {
        const plinth = makeMesh('crest_top_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.24, 0.32, 0.014, 1, 2.6)), matTrim);
        plinth.position.set(0, topY + 0.11, 0);
        animGroup.add(plinth);

        const rHorn = 0.058;
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const hornPts = [
                [sgn * 0.24, topY + 0.14, 0.02],
                [sgn * 0.56, topY + 0.22, 0.06],
                [sgn * 0.78, topY + 0.44, 0.08],
                [sgn * 0.72, topY + 0.64, 0.04]
            ];
            const hornGeo = makeTaperedTube(hornPts, [rHorn, rHorn * 0.76, rHorn * 0.44, 0.012], 12, 8);
            const horn = markNamedPart(makeMesh(`arena_crest_horn_${tag}`, hornGeo, matBrass));
            animGroup.add(horn);
            hornGeo.dispose();
        }
        const finial = makeMesh('crest_top_finial', makeFaceted(new THREE.OctahedronGeometry(0.11, 0)), matFlame, false);
        finial.scale.set(0.8, 1.4, 0.8);
        finial.position.set(0, topY + 0.36, 0.02);
        animGroup.add(finial);
    }

    if (hasBraziers) {
        const bowlGeo = makeLatheProfile(
            [[0, 0], [0.05, 0], [0.09, 0.06], [0.135, 0.16], [0.145, 0.19], [0.115, 0.19], [0.08, 0.10], [0, 0.10]],
            10
        );
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.082, 0));
        const flameTipGeo = makeFaceted(new THREE.ConeGeometry(0.054, 0.18, 6));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * 0.80;
            const by = 1.72;
            const bz = L.wallD * 0.5 + 0.16;

            const plate = makeMesh(`brazier_wall_plate_${tag}`, makeRoundedBox(0.10, 0.24, 0.036, 0.008, 1, 2.6), matIron);
            plate.position.set(bx, by - 0.06, L.wallD * 0.5 + 0.012);
            animGroup.add(plate);

            makeStrutBetween(`brazier_arm_${tag}`, [bx, by + 0.01, L.wallD * 0.5], [bx, by + 0.01, bz], 0.018, matIron, { embed: 0.02, parent: animGroup });
            makeStrutBetween(`brazier_brace_${tag}`, [bx, by - 0.14, L.wallD * 0.5], [bx, by, bz - 0.03], 0.014, matIron, { embed: 0.02, parent: animGroup });

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by - 0.02, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matFlame, false);
            ember.scale.set(1.0, 0.65, 1.0);
            ember.position.set(bx, by + 0.15, bz);
            animGroup.add(ember);

            const flameTip = makeMesh(`brazier_flame_${tag}`, flameTipGeo, matFlame, false);
            flameTip.position.set(bx, by + 0.26, bz);
            animGroup.add(flameTip);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        flameTipGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, 0, -0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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