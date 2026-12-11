// Asset: siege_iron_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular fortress iron gate with twin hinged leaves, prismatic portcullis & war braziers.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, portcullis_pivot) | Align: locked | Shading: hybrid

export const meta = {
    id: 'siege_iron_gate',
    name: 'Siege Iron Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'openable_gate', 'sliding_portcullis', 'tiling_wall'],
    sceneTags: ['dungeon', 'siege', 'iron', 'gate', 'fortress', 'medieval', 'modular', 'arch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'forged_iron',
            options: ['forged_iron', 'royal_bastion', 'obsidian_citadel']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCrenelation: { type: 'boolean', group: 'structure', default: true },
        hasWarBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forged Siege Gate',
            values: {
                colorway: 'forged_iron',
                accentColor: '',
                wallHeight: 3.0,
                hasCrenelation: true,
                hasWarBraziers: true,
                openAmount: 0.0,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Bastion',
            values: {
                colorway: 'forged_iron',
                accentColor: '',
                wallHeight: 2.6,
                hasCrenelation: false,
                hasWarBraziers: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Open Citadel',
            values: {
                colorway: 'royal_bastion',
                accentColor: '',
                wallHeight: 3.4,
                hasCrenelation: true,
                hasWarBraziers: true,
                openAmount: 0.8,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Obsidian Night Watch',
            values: {
                colorway: 'obsidian_citadel',
                accentColor: '#FF6B2C',
                wallHeight: 3.2,
                hasCrenelation: true,
                hasWarBraziers: true,
                openAmount: 0.4,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Royal Uncrenelated Gate',
            values: {
                colorway: 'royal_bastion',
                accentColor: '#38BDF8',
                wallHeight: 3.0,
                hasCrenelation: false,
                hasWarBraziers: true,
                openAmount: 0.6,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'fortress_battlement_wall',
        'castle_portcullis_arch',
        'siege_battering_ram',
        'iron_brazier_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'royal_bastion', 'obsidian_citadel'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasCrenelation = options.hasCrenelation !== undefined ? Boolean(options.hasCrenelation) : true;
    const hasWarBraziers = options.hasWarBraziers !== undefined ? Boolean(options.hasWarBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCrenelation, hasWarBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        forged_iron: {
            stone: '#666E7A',
            trim: '#49505C',
            iron: '#343B44',
            steel: '#9AA6B4',
            brass: '#C99742',
            wood: '#5E3D24',
            ember: '#FF8A24',
            heraldBg: '#3A2328',
            heraldPrimary: '#D4A24C'
        },
        royal_bastion: {
            stone: '#B8AA92',
            trim: '#857864',
            iron: '#39414C',
            steel: '#B2BECB',
            brass: '#D8A84E',
            wood: '#6E4726',
            ember: '#FF9E2C',
            heraldBg: '#233A63',
            heraldPrimary: '#E3B857'
        },
        obsidian_citadel: {
            stone: '#3D424D',
            trim: '#2A2E38',
            iron: '#242931',
            steel: '#7E8A98',
            brass: '#B87A3D',
            wood: '#452E1E',
            ember: '#FF5A2C',
            heraldBg: '#2C1B26',
            heraldPrimary: '#E06D3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH: 0.20,
        doorW: 1.24,
        doorH: 2.04,
        sidePierW: 0.38,
        leafGap: 0.02,
        leafThick: 0.068,
        hingeInset: 0.03,
        merlonH: 0.26,
        merlonW: 0.40,
        merlonD: 0.24,
        hasCrenelation: hasCrenelation ? 1 : 0,
        hasWarBraziers: hasWarBraziers ? 1 : 0
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gate_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrest = makeCanvasDecal('mat_gate_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.heraldPrimary,
            accentColor: emberHex,
            transparentBg: false
        });
    }, { size: 256, roughness: 0.46, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_ember) {
            matByName.mat_gate_ember.color.set(eHex);
            setDayEmissive(matByName.mat_gate_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_gate_ember, eHex, 1.55);
        }
    });

    // ---- 1. Primary Fortress Masonry Shell (Strict 2.000m Grid Lock) ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.05, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.14, L.wallD + 0.07, 0.014, 1, 2.5));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, L.wallD + 0.10, 0.012, 1, 2.5));
    const pierMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.doorW * 0.5 + 0.07);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        pilCap.position.set(pilX, L.doorH + 0.14, 0);
        animGroup.add(pilCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.045, 0.06], [0.045, 0.06], [0.032, -0.06], [-0.032, -0.06]],
        0.075,
        0.008,
        { axis: 'z', cornerRadius: 0.008 }
    ));
    for (const cx of [-0.82, -0.42, 0.0, 0.42, 0.82]) {
        for (const zDir of [1, -1]) {
            const cTag = zDir > 0 ? 'f' : 'b';
            const corbel = makeMesh(`cornice_corbel_${cTag}_${Math.round((cx + 1) * 10)}`, corbelGeo, matTrim);
            corbel.position.set(cx, L.wallH - L.corniceH - 0.045, zDir * (L.wallD * 0.5 + 0.018));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.12, 0.14, L.wallD + 0.09, 0.014, 1, 2.5));
    const lintel = markNamedPart(makeMesh('wall_arch_lintel', lintelGeo, matTrim));
    lintel.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.14], [0.12, 0.14], [0.08, -0.13], [-0.08, -0.13]],
        L.wallD + 0.12,
        0.012,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.09, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Heraldic iron shield plaque with decal on upper front header
    const shieldW = 0.28;
    const shieldH = Math.min(0.32, Math.max(0.20, headerH - 0.18));
    const shieldY = L.doorH + 0.16 + shieldH * 0.5;
    const shieldPlaque = markNamedPart(makeMesh(
        'header_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.036, 0.010, 1, 2.4)),
        matBrass
    ));
    shieldPlaque.position.set(0, Math.min(shieldY, L.wallH - L.corniceH - shieldH * 0.5 - 0.03), L.wallD * 0.5 + 0.016);
    animGroup.add(shieldPlaque);
    mountSurfaceDecal('header_crest_decal', shieldPlaque, matCrest, [shieldW * 0.80, shieldH * 0.80], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Protruding ashlar relief stones (strictly inboard of x = ±0.92m, both front & back)
    const ashlarOffsets = [
        [-0.84, 0.82, L.wallD * 0.5 + 0.006],
        [0.83, 1.24, L.wallD * 0.5 + 0.006],
        [-0.82, 2.24, L.wallD * 0.5 + 0.006],
        [0.84, 0.94, -(L.wallD * 0.5 + 0.006)],
        [-0.83, 1.56, -(L.wallD * 0.5 + 0.006)],
        [0.82, 2.18, -(L.wallD * 0.5 + 0.006)]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.13, 0.022, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarOffsets.length; i++) {
        const ash = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        ash.position.set(ashlarOffsets[i][0], ashlarOffsets[i][1], ashlarOffsets[i][2]);
        animGroup.add(ash);
    }
    ashlarGeo.dispose();

    // ---- 2. Recessed Archway Vestibule & Stone Threshold (Anti-Blind-Door) ----
    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.24, 0.055, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdSill = makeMesh(
        'gate_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.05, L.wallD + 0.06, 0.010, 1, 2.5)),
        matTrim
    );
    thresholdSill.position.set(0, 0.025, 0);
    animGroup.add(thresholdSill);

    // Rear siege drawbar brackets & oak bar on back face (-Z) for 360-degree detail
    const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.14, 0.09, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const br = makeMesh(`rear_bar_bracket_${tag}`, rearBracketGeo, matIron);
        br.position.set(sgn * (L.doorW * 0.5 + 0.12), 1.18, -(L.wallD * 0.5 + 0.04));
        animGroup.add(br);
    }
    rearBracketGeo.dispose();

    const rearWinchBox = makeMesh(
        'rear_portcullis_winch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.18, 0.12, 0.012, 1, 2.5)),
        matIron
    );
    rearWinchBox.position.set(0, L.doorH + 0.24, -(L.wallD * 0.5 + 0.05));
    animGroup.add(rearWinchBox);

    const winchDrumGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.36, 10);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('rear_winch_drum', winchDrumGeo, matWood);
    winchDrum.position.set(0, L.doorH + 0.24, -(L.wallD * 0.5 + 0.09));
    animGroup.add(winchDrum);
    winchDrumGeo.dispose();

    // ---- 3. Sliding Iron Portcullis Mechanism (prismatic_slide on +Y) ----
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, 0, L.wallD * 0.5 - 0.12], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [0, 0.55] },
        defaultOpenRatio: openAmount
    }));
    const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * 0.48, 0]
    });

    const portBeam = markNamedPart(makeMesh(
        'portcullis_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.08, 0.085, 0.055, 0.008, 1, 2.6)),
        matIron
    ));
    portBeam.position.set(0, L.doorH - 0.14, 0);
    portcullisOff.add(portBeam);

    const portSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032, 0.22, 4)));
    portSpikeGeo.rotateX(Math.PI);
    const portBarGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8);
    for (let i = -2; i <= 2; i++) {
        const sx = i * 0.22;
        const spike = makeMesh(`portcullis_spike_${i + 3}`, portSpikeGeo, matSteel);
        spike.position.set(sx, L.doorH - 0.27, 0);
        const bar = makeMesh(`portcullis_bar_${i + 3}`, portBarGeo, matIron);
        bar.position.set(sx, L.doorH - 0.02, 0);
        portcullisOff.add(spike, bar);
    }
    portSpikeGeo.dispose();
    portBarGeo.dispose();

    // ---- 4. Twin Hinged Heavy Siege Iron Gate Leaves (door_l_pivot & door_r_pivot) ----
    const leafW = (L.doorW - L.hingeInset * 2 - L.leafGap) * 0.5;
    const leafH = L.doorH - 0.07;
    const leafCenterY = 0.05 + leafH * 0.5;
    const hingeZ = L.wallD * 0.5 - 0.035;
    const rRivet = 0.018;
    const rBar = 0.016;
    const rRing = 0.052;

    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const grilleBarGeo = new THREE.CylinderGeometry(rBar, rBar, 0.72, 8);
    const finialGeo = makeFaceted(new THREE.ConeGeometry(0.026, 0.09, 4));
    const knockerRingGeo = new THREE.TorusGeometry(rRing, 0.013, 6, 12);
    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.12, 8);

    const buildGateLeaf = (side) => {
        const isLeft = side === 'l';
        const dirX = isLeft ? 1 : -1;
        const hingeX = isLeft ? -(L.doorW * 0.5 - L.hingeInset) : (L.doorW * 0.5 - L.hingeInset);
        const openAngle = isLeft ? -openAmount * 1.45 : openAmount * 1.45;
        const limitsY = isLeft ? [-95, 0] : [0, 95];

        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, 0, hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limitsY },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, openAngle, 0] });

        // Lower armored iron plate + oak core backing
        const lowerH = 1.06;
        const lowerPlate = markNamedPart(makeMesh(
            `gate_leaf_lower_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(leafW, lowerH, L.leafThick, 0.010, 1, 2.5)),
            matIron
        ));
        lowerPlate.position.set(dirX * leafW * 0.5, 0.05 + lowerH * 0.5, 0);
        off.add(lowerPlate);

        const woodBack = makeMesh(
            `gate_leaf_wood_${side}`,
            makeRoundedBox(leafW - 0.06, lowerH - 0.08, 0.032, 0.008, 1, 2.5),
            matWood
        );
        woodBack.position.set(dirX * leafW * 0.5, 0.05 + lowerH * 0.5, -0.028);
        off.add(woodBack);

        // Perimeter heavy iron stiles & top/mid rails
        const stileW = 0.075;
        const outerStile = makeMesh(
            `gate_outer_stile_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(stileW, leafH, L.leafThick + 0.016, 0.010, 1, 2.5)),
            matIron
        );
        outerStile.position.set(dirX * (stileW * 0.5), leafCenterY, 0);
        off.add(outerStile);

        const innerStile = makeMesh(
            `gate_inner_stile_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(stileW, leafH, L.leafThick + 0.016, 0.010, 1, 2.5)),
            matIron
        );
        innerStile.position.set(dirX * (leafW - stileW * 0.5), leafCenterY, 0);
        off.add(innerStile);

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.02, 0.085, L.leafThick + 0.022, 0.009, 1, 2.5));
        for (const [ri, ry] of [[1, 0.14], [2, 1.08], [3, 0.05 + leafH - 0.045]]) {
            const rail = makeMesh(`gate_rail_${side}_${ri}`, railGeo, matIron);
            rail.position.set(dirX * leafW * 0.5, ry, 0);
            off.add(rail);
        }
        railGeo.dispose();

        // Diagonal X-brace iron straps on lower armored panel
        const pBL = [dirX * 0.08, 0.22, L.leafThick * 0.5 + 0.004];
        const pTR = [dirX * (leafW - 0.08), 1.00, L.leafThick * 0.5 + 0.004];
        const pTL = [dirX * 0.08, 1.00, L.leafThick * 0.5 + 0.004];
        const pBR = [dirX * (leafW - 0.08), 0.22, L.leafThick * 0.5 + 0.004];
        makeStrutBetween(`gate_xbrace_a_${side}`, pBL, pTR, 0.022, matSteel, { embed: 0.01, radialSeg: 6, parent: off });
        makeStrutBetween(`gate_xbrace_b_${side}`, pTL, pBR, 0.022, matSteel, { embed: 0.01, radialSeg: 6, parent: off });

        // Upper forged iron siege grille bars + spearhead finials
        for (let b = 0; b < 3; b++) {
            const bx = dirX * (0.14 + b * ((leafW - 0.28) / 2));
            const bar = makeMesh(`gate_grille_bar_${side}_${b + 1}`, grilleBarGeo, matIron);
            bar.position.set(bx, 1.48, 0);
            const fin = makeMesh(`gate_grille_finial_${side}_${b + 1}`, finialGeo, matSteel);
            fin.position.set(bx, 1.87, 0);
            off.add(bar, fin);
        }

        // Chunky 1.5x domed steel rivets along mid & bottom rails
        for (let rv = 0; rv < 4; rv++) {
            const rx = dirX * (0.09 + rv * ((leafW - 0.18) / 3));
            for (const [ryIdx, ry] of [[1, 0.14], [2, 1.08]]) {
                const rivet = makeMesh(`gate_rivet_${side}_${ryIdx}_${rv + 1}`, rivetGeo, matSteel);
                rivet.position.set(rx, ry, L.leafThick * 0.5 + 0.012);
                off.add(rivet);
            }
        }

        // Heavy hinge knuckles anchored on outer stile
        for (const [hi, hy] of [[1, 0.36], [2, 1.66]]) {
            const knuckle = makeMesh(`gate_hinge_knuckle_${side}_${hi}`, hingeKnuckleGeo, matSteel);
            knuckle.position.set(0, hy, 0.018);
            off.add(knuckle);
        }

        // Cast brass lion-ring knocker on front face
        const knockerX = dirX * (leafW - 0.14);
        const boss = makeMesh(
            `gate_knocker_boss_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.036, 0.014, 1, 2.4)),
            matBrass
        );
        boss.position.set(knockerX, 1.08, L.leafThick * 0.5 + 0.016);
        const ring = makeMesh(`gate_knocker_ring_${side}`, knockerRingGeo, matBrass);
        ring.position.set(knockerX, 1.03, L.leafThick * 0.5 + 0.036);
        off.add(boss, ring);

        // Asymmetric hero focal accent: heavy forged brass padlock on left leaf meeting edge
        if (isLeft) {
            const lockBody = markNamedPart(makeMesh(
                'gate_siege_padlock',
                bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.11, 0.048, 0.012, 1, 2.4)),
                matBrass
            ));
            lockBody.position.set(dirX * (leafW - 0.035), 0.90, L.leafThick * 0.5 + 0.032);
            const shackleGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 10, Math.PI);
            const shackle = makeMesh('gate_padlock_shackle', shackleGeo, matSteel);
            shackle.position.set(dirX * (leafW - 0.035), 0.955, L.leafThick * 0.5 + 0.032);
            off.add(lockBody, shackle);
            shackleGeo.dispose();
        }

        addAutoCollider(off, { name: `col_gate_leaf_${side}`, type: 'box', parentNode: pivot, layer: 'mechanism' });
        return pivot;
    };

    buildGateLeaf('l');
    buildGateLeaf('r');

    rivetGeo.dispose();
    grilleBarGeo.dispose();
    finialGeo.dispose();
    knockerRingGeo.dispose();
    hingeKnuckleGeo.dispose();

    // ---- 5. Toggleable Structure: Defensive Stone Crenelations (hasCrenelation) ----
    if (hasCrenelation) {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.014, 1, 2.5));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.03, 0.055, L.merlonD + 0.03, 0.010, 1, 2.5));
        for (const [mi, mx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + L.merlonH * 0.5 - 0.015, 0.04);
            const cap = makeMesh(`wall_merlon_cap_${mi}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.wallH + L.merlonH + 0.01, 0.04);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    }

    // ---- 6. Toggleable Structure: Twin Wall-Mounted War Braziers (hasWarBraziers) ----
    if (hasWarBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [0.055, 0.0],
            [0.088, 0.06],
            [0.096, 0.12],
            [0.072, 0.12],
            [0.064, 0.05],
            [0, 0.05]
        ], 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.18, 0.036, 0.008, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * 0.84;
            const by = 1.68;
            const bz = L.wallD * 0.5 + 0.12;

            const plate = makeMesh(`brazier_plate_${tag}`, mountPlateGeo, matIron);
            plate.position.set(bx, by - 0.04, L.wallD * 0.5 + 0.01);
            animGroup.add(plate);

            makeStrutBetween(`brazier_arm_${tag}`, [bx, by, L.wallD * 0.5 - 0.01], [bx, by, bz], 0.018, matIron, {
                embed: 0.012, radialSeg: 6, parent: animGroup
            });
            makeStrutBetween(`brazier_brace_${tag}`, [bx, by - 0.12, L.wallD * 0.5 - 0.01], [bx, by - 0.01, bz - 0.02], 0.014, matIron, {
                embed: 0.012, radialSeg: 6, parent: animGroup
            });

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by - 0.02, bz);
            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(bx, by + 0.11, bz);
            ember.scale.set(1.0, 1.35, 1.0);
            animGroup.add(bowl, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        mountPlateGeo.dispose();
    }

    // ---- 7. Standard Modular Snap Sockets & Pier Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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