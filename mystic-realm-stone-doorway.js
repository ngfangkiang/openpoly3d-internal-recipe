// Asset: mystic_realm_stone_doorway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked mystic realm stone doorway with twin articulated runic doors, recessed vestibule, and arcane crystal sconces.
export const meta = {
    id: 'mystic_realm_stone_doorway',
    name: 'Mystic Realm Stone Doorway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'arcane_rune_glow'],
    sceneTags: ['mystic', 'realm', 'stone', 'doorway', 'dungeon', 'modular', 'arch', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_obsidian', options: ['astral_obsidian', 'moonlit_marble', 'ancient_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRuneBraziers: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'runic_crest', options: ['runic_crest', 'stepped_cornice', 'arch_crown'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Astral Stone Portal',
            values: { colorway: 'astral_obsidian', accentColor: '', wallHeight: 3.0, hasRuneBraziers: true, topTrimStyle: 'runic_crest', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Sanctum Gate',
            values: { colorway: 'astral_obsidian', accentColor: '', wallHeight: 2.6, hasRuneBraziers: false, topTrimStyle: 'stepped_cornice', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Moonlit Open Archway',
            values: { colorway: 'moonlit_marble', accentColor: '', wallHeight: 3.4, hasRuneBraziers: true, topTrimStyle: 'arch_crown', openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Awakened Night Runes',
            values: { colorway: 'astral_obsidian', accentColor: '#00E5FF', wallHeight: 3.0, hasRuneBraziers: true, topTrimStyle: 'arch_crown', openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Ruin Doorway',
            values: { colorway: 'ancient_moss', accentColor: '#FF3B6B', wallHeight: 3.2, hasRuneBraziers: false, topTrimStyle: 'runic_crest', openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['mystic_rune_brazier', 'dungeon_stone_wall_2m', 'arcane_portal_pedestal', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_obsidian', 'moonlit_marble', 'ancient_moss'], 'astral_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRuneBraziers = options.hasRuneBraziers !== undefined ? Boolean(options.hasRuneBraziers) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['runic_crest', 'stepped_cornice', 'arch_crown'], 'runic_crest');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRuneBraziers, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        astral_obsidian: { stone: '#586072', trim: '#3D4352', wood: '#433548', metal: '#B89652', rune: '#00E5FF' },
        moonlit_marble: { stone: '#B9C0CC', trim: '#848DA0', wood: '#5A4A3E', metal: '#D4A24C', rune: '#7B61FF' },
        ancient_moss: { stone: '#5D6C63', trim: '#414E46', wood: '#4E3B2B', metal: '#9E824C', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_obsidian;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.20,
        doorW: 1.12,
        doorH: 1.98,
        sillH: 0.07,
        pilasterW: 0.14,
        sidePierW: 0.44,
        leafGap: 0.024,
        doorThick: 0.068,
        rMedallion: 0.17,
        rKnocker: 0.048
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_mystic_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_mystic_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mystic_door_core', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_mystic_bronze', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matRuneCore = makeMat('mat_mystic_rune_core', 'emissive_core', {
        color: runeHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_mystic_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim,
            primaryColor: pal.metal,
            accentColor: runeHex,
            transparentBg: true
        });
        ctx.save();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.lineTo(w * 0.62, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.lineTo(w * 0.38, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, {
        size: 256,
        roughness: 0.32,
        metalness: 0.25,
        clipCircle: true,
        transparent: true,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_obsidian;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_mystic_stone) matByName.mat_mystic_stone.color.set(p.stone);
        if (matByName.mat_mystic_trim) matByName.mat_mystic_trim.color.set(p.trim);
        if (matByName.mat_mystic_door_core) matByName.mat_mystic_door_core.color.set(p.wood);
        if (matByName.mat_mystic_bronze) matByName.mat_mystic_bronze.color.set(p.metal);
        if (matByName.mat_mystic_rune_core) {
            matByName.mat_mystic_rune_core.color.set(r);
            setDayEmissive(matByName.mat_mystic_rune_core, r, 0.35);
            setNightEmissive(matByName.mat_mystic_rune_core, r, 1.55);
        }
        if (matByName.mat_mystic_medallion_decal) {
            setDayEmissive(matByName.mat_mystic_medallion_decal, r, 0.25);
            setNightEmissive(matByName.mat_mystic_medallion_decal, r, 1.25);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.014, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.doorH + 0.08, L.wallD + 0.06, 0.014, 1, smooth));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, 0.16, L.wallD + 0.088, 0.014, 1, smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.12, L.wallD + 0.096, 0.014, 1, smooth));

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.doorW * 0.5 + L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const pilBase = makeMesh(`arch_pilaster_base_${tag}`, pilasterBaseGeo, matStone);
        pilBase.position.set(pilX, 0.08, 0);
        animGroup.add(pilBase);

        const pilCap = makeMesh(`arch_pilaster_cap_${tag}`, pilasterCapGeo, matBronze);
        pilCap.position.set(pilX, L.doorH + 0.09, 0);
        animGroup.add(pilCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    pilasterCapGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const threshold = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.016, L.sillH, L.wallD + 0.08, 0.012, 1, smooth)),
        matTrim
    ));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    const archSpan = L.doorW + L.pilasterW * 1.6;
    const archHoodPts = [
        [-archSpan * 0.5, -0.02],
        [-archSpan * 0.44, 0.14],
        [-0.22, 0.28],
        [0, 0.34],
        [0.22, 0.28],
        [archSpan * 0.44, 0.14],
        [archSpan * 0.5, -0.02],
        [archSpan * 0.38, -0.02],
        [0.18, 0.16],
        [0, 0.20],
        [-0.18, 0.16],
        [-archSpan * 0.38, -0.02]
    ];
    const archHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archHoodPts, L.wallD + 0.072, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const archHood = markNamedPart(makeMesh('mystic_arch_hood', archHoodGeo, matTrim));
    archHood.position.set(0, L.doorH + 0.02, 0);
    animGroup.add(archHood);
    archHoodGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.17], [0.14, 0.17], [0.09, -0.15], [-0.09, -0.15]],
        L.wallD + 0.11,
        0.014,
        { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_rune_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.19, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keyGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
    for (const sgn of [-1, 1]) {
        const keyGem = makeMesh(sgn > 0 ? 'keystone_gem_front' : 'keystone_gem_back', keyGemGeo, matRuneCore, false);
        keyGem.scale.set(0.85, 1.35, 0.55);
        keyGem.position.set(0, L.doorH + 0.19, sgn * (L.wallD * 0.5 + 0.058));
        animGroup.add(keyGem);
    }
    keyGemGeo.dispose();

    if (headerH >= 0.62) {
        const medY = Math.min(L.wallH - L.corniceH - L.rMedallion - 0.04, L.doorH + 0.52);
        const medGeo = new THREE.CylinderGeometry(L.rMedallion, L.rMedallion * 1.06, 0.036, 16);
        medGeo.rotateX(Math.PI * 0.5);
        const medallion = markNamedPart(makeMesh('header_rune_medallion', medGeo, matTrim));
        medallion.position.set(0, medY, L.wallD * 0.5 + 0.012);
        animGroup.add(medallion);
        mountSurfaceDecal('header_rune_sigil_decal', medallion, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
        medGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.78, 0.88, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.77, 1.24, L.wallD * 0.5 + 0.008, 0.26, 0.13],
        [-0.76, 1.88, L.wallD * 0.5 + 0.008, 0.22, 0.15],
        [0.79, 2.26, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [-0.77, 1.12, -(L.wallD * 0.5 + 0.008), 0.26, 0.14],
        [0.76, 1.94, -(L.wallD * 0.5 + 0.008), 0.24, 0.15]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 < L.wallH - L.corniceH - 0.06) {
            const ashGeo = makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4);
            const ash = makeMesh(`wall_ashlar_${i + 1}`, ashGeo, matTrim);
            ash.position.set(ax, ay, az);
            ash.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(ash);
            ashGeo.dispose();
        }
    }

    if (topTrimStyle === 'runic_crest') {
        const crestPts = [[-0.44, 0], [-0.30, 0.24], [0, 0.36], [0.30, 0.24], [0.44, 0]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.wallD - 0.04, 0.014, { axis: 'z', cornerRadius: 0.012 }));
        const crest = markNamedPart(makeMesh('top_runic_crest', crestGeo, matTrim));
        crest.position.set(0, L.wallH - 0.01, 0);
        animGroup.add(crest);
        crestGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, L.wallD - 0.06, 0.014, 1, 2.5));
        const capGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spur = makeMesh(`top_finial_spur_${tag}`, spurGeo, matTrim);
            spur.position.set(sgn * 0.78, L.wallH + 0.095, 0);
            const spurGem = makeMesh(`top_finial_gem_${tag}`, capGemGeo, matRuneCore, false);
            spurGem.position.set(sgn * 0.78, L.wallH + 0.23, 0);
            animGroup.add(spur, spurGem);
        }
        spurGeo.dispose();
        capGemGeo.dispose();
    } else if (topTrimStyle === 'stepped_cornice') {
        const capSlab = markNamedPart(makeMesh(
            'top_stepped_cap',
            makeRoundedBox(L.wallW - 0.04, 0.08, L.wallD + 0.02, 0.012, 1, 2.5),
            matStone
        ));
        capSlab.position.set(0, L.wallH + 0.032, 0);
        animGroup.add(capSlab);

        const dentilGeo = makeRoundedBox(0.10, 0.075, L.wallD + 0.115, 0.008, 1, 2.5);
        for (let i = -3; i <= 3; i++) {
            const dentil = makeMesh(`cornice_dentil_${i + 4}`, dentilGeo, matBronze);
            dentil.position.set(i * 0.26, L.wallH - L.corniceH - 0.028, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else {
        const crownArchPts = [
            [-0.58, 0], [-0.46, 0.22], [-0.20, 0.34], [0, 0.38], [0.20, 0.34], [0.46, 0.22], [0.58, 0],
            [0.42, 0], [0.28, 0.16], [0, 0.22], [-0.28, 0.16], [-0.42, 0]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownArchPts, L.wallD - 0.06, 0.014, { axis: 'z', cornerRadius: 0.010 }));
        const crown = markNamedPart(makeMesh('top_arch_crown', crownGeo, matBronze));
        crown.position.set(0, L.wallH - 0.01, 0);
        animGroup.add(crown);
        crownGeo.dispose();

        const orbCrystal = markNamedPart(makeMesh('top_crown_crystal', makeFaceted(new THREE.OctahedronGeometry(0.088, 0)), matRuneCore, false));
        orbCrystal.scale.set(0.85, 1.35, 0.85);
        orbCrystal.position.set(0, L.wallH + 0.14, 0);
        orbCrystal.userData.allowFloat = true;
        animGroup.add(orbCrystal);
    }

    const vestibule = markNamedPart(makeMesh(
        'doorway_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - L.sillH, 0.24, 0.06, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.sillH + (L.doorH - L.sillH) * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const leafW = (L.doorW - 0.06 - L.leafGap) * 0.5;
    const leafH = L.doorH - L.sillH - 0.03;
    const hingeZ = L.wallD * 0.5 - 0.025;
    const hingeXAbs = L.doorW * 0.5 - 0.03;

    const leafGeo = makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5);
    const panelGeo = makeRecessedPanel(leafW - 0.09, leafH - 0.24, 0.026, 0.035, 0.018, 0.006);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.82, 0.064, L.doorThick + 0.022, 0.008, 1, 2.8));
    const runeBarGeo = makeRoundedBox(0.026, leafH * 0.44, L.doorThick + 0.016, 0.006, 1, 2.4);
    const bossGeo = new THREE.CylinderGeometry(0.052, 0.060, 0.026, 12);
    bossGeo.rotateX(Math.PI * 0.5);
    const ringGeo = new THREE.TorusGeometry(L.rKnocker, 0.011, 6, 14);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const pivotX = isLeft ? -hingeXAbs : hingeXAbs;
        const inwardDir = isLeft ? 1 : -1;
        const rotSign = isLeft ? -1 : 1;

        const dPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, L.sillH, hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: isLeft ? [-95, 0] : [0, 95] },
            defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${side}_open_offset`, { rot: [0, rotSign * openAmount * 1.42, 0] });

        const leaf = markNamedPart(makeMesh(`door_leaf_${side}`, leafGeo, matWood));
        leaf.position.set(inwardDir * leafW * 0.5, leafH * 0.5, 0);
        dOff.add(leaf);

        const panelFront = makeMesh(`door_panel_front_${side}`, panelGeo, matTrim);
        panelFront.position.set(inwardDir * leafW * 0.5, leafH * 0.5, L.doorThick * 0.5 + 0.002);
        dOff.add(panelFront);

        for (const [bi, by] of [[1, 0.34], [2, leafH - 0.34]]) {
            const strap = makeMesh(`door_strap_${side}_${bi}`, strapGeo, matBronze);
            strap.position.set(inwardDir * (leafW * 0.44), by, 0);
            dOff.add(strap);
        }

        const runeBar = makeMesh(`door_rune_inlay_${side}`, runeBarGeo, matRuneCore, false);
        runeBar.position.set(inwardDir * (leafW * 0.5), leafH * 0.52, 0);
        dOff.add(runeBar);

        const boss = makeMesh(`door_knocker_boss_${side}`, bossGeo, matBronze);
        boss.position.set(inwardDir * (leafW * 0.78), leafH * 0.48, L.doorThick * 0.5 + 0.010);
        dOff.add(boss);

        const ring = makeMesh(`door_knocker_ring_${side}`, ringGeo, matBronze);
        ring.position.set(inwardDir * (leafW * 0.78), leafH * 0.45, L.doorThick * 0.5 + 0.028);
        dOff.add(ring);
    }
    leafGeo.dispose();
    panelGeo.dispose();
    strapGeo.dispose();
    runeBarGeo.dispose();
    bossGeo.dispose();
    ringGeo.dispose();

    if (hasRuneBraziers) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.04, 0.010, 1, 2.6));
        const armGeo = makeRoundedBox(0.055, 0.055, 0.14, 0.008, 1, 2.5);
        const bowlGeo = new THREE.CylinderGeometry(0.088, 0.052, 0.085, 8);
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
        const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.032, 0.008, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.79;
            const by = 1.58;
            const bz = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, backplateGeo, matBronze));
            plate.position.set(bx, by, bz + 0.012);
            const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matBronze);
            arm.position.set(bx, by - 0.02, bz + 0.075);
            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(bx, by + 0.035, bz + 0.13);
            const crystal = markNamedPart(makeMesh(`brazier_crystal_${tag}`, crystalGeo, matRuneCore, false));
            crystal.scale.set(0.85, 1.45, 0.85);
            crystal.position.set(bx, by + 0.155, bz + 0.13);
            animGroup.add(plate, arm, bowl, crystal);

            const rearTie = makeMesh(`rear_iron_tie_${tag}`, rearTieGeo, matBronze);
            rearTie.position.set(bx, by, -(L.wallD * 0.5 + 0.010));
            animGroup.add(rearTie);
        }
        backplateGeo.dispose();
        armGeo.dispose();
        bowlGeo.dispose();
        crystalGeo.dispose();
        rearTieGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    if (pierL) addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierR) addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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