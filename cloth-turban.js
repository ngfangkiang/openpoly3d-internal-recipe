// Asset: cloth_turban | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype #5 Wearable Accessory (Headgear - Turban) | Zero-clipping chibi pop-vinyl drape

export const meta = {
    id: 'cloth_turban',
    name: 'Royal Silk Cloth Turban',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { 
        surface: 'socket', 
        clearanceRadius: 0.28, 
        canStackOnTop: false, 
        defaultForwardAxis: '+Z', 
        upAxis: '+Y',
        hairOcclusion: 'hide_hair' 
    },
    affordances: ['equippable_head', 'dyeable_accent', 'swaying_tassel'],
    sceneTags: ['headwear', 'arabian', 'cloth', 'turban', 'southeast_asia'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_indigo', options: ['royal_indigo', 'desert_gold', 'crimson_sultan'] },
        silkFoldsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        crestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        tasselSway: { type: 'number', group: 'state', default: 0.1, min: 0.0, max: 1.0, step: 0.1 },
        hasFrontGem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sultan Indigo Fold', values: { colorway: 'royal_indigo', silkFoldsTier: 2, crestHeight: 1.0, tasselSway: 0.1, hasFrontGem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nomad Simple Cap', values: { colorway: 'desert_gold', silkFoldsTier: 1, crestHeight: 0.8, tasselSway: 0.0, hasFrontGem: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Crimson dome', values: { colorway: 'crimson_sultan', silkFoldsTier: 3, crestHeight: 1.3, tasselSway: 0.4, hasFrontGem: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Mystic', values: { colorway: 'royal_indigo', silkFoldsTier: 2, crestHeight: 1.1, tasselSway: 0.2, hasFrontGem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Caliph Wrap', values: { colorway: 'desert_gold', silkFoldsTier: 2, crestHeight: 0.9, tasselSway: 0.3, hasFrontGem: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'paladin_helm', 'forest_camp_lantern', 'elven_watchtower'],
    trademarkNotice: 'OpenPoly3D MIT'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeOffsetGroup,
        evalWearableClearance, makeHelmetShell, makeHelmetVisor, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_indigo', 'desert_gold', 'crimson_sultan'], 'royal_indigo');
    const silkFoldsTier = clampInt(options.silkFoldsTier, 1, 3, 2);
    const crestHeight = clamp(options.crestHeight, 0.8, 1.3, 1.0);
    const tasselSway = clamp(options.tasselSway, 0.0, 1.0, 0.1);
    const hasFrontGem = options.hasFrontGem !== undefined ? Boolean(options.hasFrontGem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, silkFoldsTier, crestHeight, tasselSway, hasFrontGem, nightMode, scale: S });

    const PALETTES = {
        royal_indigo: { primary: '#2F6FD6', trim: '#FFF6E5', metal: '#D4A24C', gem: '#00E5FF' },
        desert_gold: { primary: '#E2C285', trim: '#4A3525', metal: '#8E99A8', gem: '#FF9E2C' },
        crimson_sultan: { primary: '#C93B4B', trim: '#EEF5FB', metal: '#E6B84C', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_indigo;
    const gemHex = pal.gem;

    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', { headH, fitClearance: 1.04, hairVolume: 0.95 });

    const L = strictLayout({
        S,
        baseR: 0.116 * S,
        turbanH: 0.18 * S * crestHeight,
        turbanW: 0.25 * S * (0.95 + silkFoldsTier * 0.05),
        turbanD: 0.24 * S,
        backDropH: 0.12 * S,
        gemW: 0.038 * S,
        tasselL: 0.22 * S
    });

    const matSilkPrimary = makeMat('mat_turban_silk_primary', 'primary_surface', { 
        color: pal.primary, 
        roughness: 0.72, 
        metalness: 0.02, 
        microKind: 'cloth_fold' 
    });
    const matSilkTrim = makeMat('mat_turban_silk_trim', 'cloth_accent', { 
        color: pal.trim, 
        roughness: 0.78, 
        metalness: 0.01, 
        microKind: 'cloth_fold' 
    });
    const matGold = makeMat('mat_turban_gold', 'metal_hardware', { 
        color: pal.metal, 
        roughness: 0.25, 
        metalness: 0.58, 
        hdrMetalness: 0.92 
    });
    const matGem = makeMat('mat_turban_gem', 'emissive_core', {
        color: gemHex, 
        roughness: 0.10, 
        metalness: 0.25,
        emissive: gemHex, 
        emissiveIntensity: nightMode ? 1.4 : 0.15,
        dayEmissive: gemHex, 
        dayEmissiveIntensity: 0.15, 
        nightEmissive: gemHex, 
        nightEmissiveIntensity: 1.4, 
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_indigo;
        const g = p.gem;
        if (matByName.mat_turban_silk_primary) matByName.mat_turban_silk_primary.color.set(p.primary);
        if (matByName.mat_turban_silk_trim) matByName.mat_turban_silk_trim.color.set(p.trim);
        if (matByName.mat_turban_gold) matByName.mat_turban_gold.color.set(p.metal);
        if (matByName.mat_turban_gem) {
            matByName.mat_turban_gem.color.set(g);
            setDayEmissive(matByName.mat_turban_gem, g, 0.15);
            setNightEmissive(matByName.mat_turban_gem, g, 1.4);
        }
    });

    const turbanPivot = markNamedPart(makeBonePivot('turban_root_pivot', animGroup, [0, headH * 0.46, 0], {
        role: 'headgear_base', kind: 'rigid_pivot', order: 'XYZ'
    }));

    const helmetBaseGeo = makeHelmetShell(headH, {
        style: 'dome_helm',
        expand: 0.04 * S,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 28,
        faceBotElevDeg: -42,
        bottomCutRatio: 0.08
    });
    const baseCap = makeMesh('turban_base_cap', helmetBaseGeo, matSilkPrimary);
    baseCap.position.set(0, -headH * 0.46, 0);
    turbanPivot.add(baseCap);

    const foldsOffsetGroup = makeOffsetGroup(turbanPivot, 'turban_folds_offset', { rot: [0.06, 0, 0], pos: [0, 0.06 * S, 0.01 * S] });
    
    const countFolds = 3 + silkFoldsTier * 2;
    for (let i = 0; i < countFolds; i++) {
        const theta = (i / (countFolds - 1)) * Math.PI;
        const scaleVal = 1.0 + Math.sin(theta) * 0.08;
        const zShift = Math.cos(theta) * 0.05 * L.turbanD;
        const yRot = (i * 15 * Math.PI) / 180;
        
        const torusY = Math.sin(theta) * 0.03 * S;
        const torusGeo = new THREE.TorusGeometry(L.baseR * scaleVal, 0.032 * S, 12, 32);
        const foldMesh = makeMesh(`silk_fold_${i}`, torusGeo, (i % 2 === 0) ? matSilkPrimary : matSilkTrim);
        foldMesh.rotation.set(Math.PI * 0.5 + 0.12, 0.05, yRot);
        foldMesh.position.set(0, torusY, zShift);
        foldsOffsetGroup.add(foldMesh);
    }

    const peakOffsetGroup = makeOffsetGroup(turbanPivot, 'turban_peak_offset', { rot: [0, 0, 0], pos: [0, 0.11 * S, -0.01 * S] });
    const lathePoints = [
        [0, -0.02 * S],
        [0.08 * S, 0],
        [0.11 * S, 0.06 * S],
        [0.06 * S, L.turbanH],
        [0.02 * S, L.turbanH + 0.04 * S],
        [0, L.turbanH + 0.06 * S]
    ].map(p => new THREE.Vector2(p[0], p[1]));
    const peakGeo = makeLatheProfile(lathePoints, 16);
    const peakDome = makeMesh('turban_peak_dome', peakGeo, matSilkPrimary);
    peakDome.scale.set(0.98, 1.0, 1.15);
    peakOffsetGroup.add(peakDome);

    const backTailsBone = makeBonePivot('turban_back_tails_pivot', turbanPivot, [0, 0, -L.baseR], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 30], y: [-20, 20] }
    });
    
    const drapeGeo = makeRoundedBox(0.08 * S, L.backDropH, 0.016 * S, 0.005 * S, 2, 2.5);
    const drapeMesh = makeMesh('turban_back_drape', drapeGeo, matSilkTrim);
    drapeMesh.position.set(0, -L.backDropH * 0.42, -0.01 * S);
    drapeMesh.rotation.set(0.12, 0, 0);
    backTailsBone.add(drapeMesh);

    const tasselRootBone = makeBonePivot('turban_tassel_pivot', turbanPivot, [0, L.turbanH + 0.16 * S, -0.02 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 45], z: [-35, 35] }
    });

    const swayOffset = tasselSway * 0.08 * S;
    const tasselPoints = [
        [0, 0, 0],
        [swayOffset * 0.5, -L.tasselL * 0.35, -0.01 * S],
        [swayOffset, -L.tasselL * 0.72, -0.022 * S],
        [swayOffset * 1.3, -L.tasselL, -0.035 * S]
    ].map(p => new THREE.Vector3(p[0], p[1], p[2]));
    const tasselRadii = [0.012 * S, 0.009 * S, 0.015 * S, 0.003 * S];
    
    const tasselRig = makeSkinnedTube('turban_tassel_fringe', tasselPoints, tasselRadii, matSilkTrim, {
        boneCount: 3,
        bonePrefix: 'tassel_node',
        pinRoot: true,
        parent: tasselRootBone
    });

    if (hasFrontGem) {
        const crownBase = makeMesh('jewel_crown_holder', makeRoundedBox(L.gemW * 1.4, L.gemW * 1.8, 0.012 * S, 0.004 * S, 2, 2.5), matGold);
        crownBase.position.set(0, 0.02 * S, L.baseR + 0.065 * S);
        crownBase.rotation.set(-0.16, 0, 0);
        turbanPivot.add(crownBase);

        const jewelGeo = new THREE.CylinderGeometry(L.gemW, L.gemW * 0.7, 0.012 * S, 8);
        jewelGeo.rotateX(Math.PI * 0.5);
        const jewelMesh = makeMesh('jewel_front_gem', jewelGeo, matGem);
        jewelMesh.position.set(0, 0.02 * S, L.baseR + 0.073 * S);
        jewelMesh.rotation.set(-0.16, 0, 0);
        turbanPivot.add(jewelMesh);

        const featherPoint = [
            [0, 0, 0],
            [0, 0.04 * S, 0.006 * S],
            [0.01 * S, 0.08 * S, 0.016 * S],
            [0.022 * S, 0.13 * S, 0.025 * S]
        ].map(p => new THREE.Vector3(p[0], p[1], p[2]));
        const featherPlume = makeTaperedTube(featherPoint, [0.003 * S, 0.014 * S, 0.018 * S, 0.001 * S], 8, 4, {
            profile: 'ribbon',
            aspect: 1.85
        });
        const plumeMesh = makeMesh('feather_plume', featherPlume, matSilkTrim);
        plumeMesh.position.set(-0.004 * S, 0.028 * S, L.baseR + 0.076 * S);
        plumeMesh.rotation.set(-0.25, 0, -0.06);
        turbanPivot.add(plumeMesh);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'hide_hair' });
    addCollider({ name: 'col_turban_hub', type: 'sphere', parentNode: turbanPivot, center: [0, 0.04 * S, 0], radius: 0.16 * S, layer: 'equipment' });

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