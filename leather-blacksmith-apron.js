// Asset: leather_blacksmith_apron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'leather_blacksmith_apron',
    name: 'Leather Blacksmith Apron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'cosmetic_skin'],
    sceneTags: ['wearable', 'blacksmith', 'crafting', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heavy_tan', options: ['heavy_tan', 'smutty_charcoal', 'rust_forged'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        hasFrontPouch: { type: 'boolean', group: 'structure', default: true },
        hasHammerLoop: { type: 'boolean', group: 'structure', default: true },
        weathering: { type: 'select', group: 'style', default: 'subtle', options: ['none', 'subtle', 'worn'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heavy Tan Apron', values: { colorway: 'heavy_tan', accentColor: '', buildWidth: 1.0, hasFrontPouch: true, hasHammerLoop: true, weathering: 'subtle', scale: 1.0 } },
        compact_min: { label: 'Agile Apprentice', values: { colorway: 'rust_forged', accentColor: '', buildWidth: 0.88, hasFrontPouch: false, hasHammerLoop: true, weathering: 'none', scale: 0.85 } },
        grand_max: { label: 'Master Armorer', values: { colorway: 'smutty_charcoal', accentColor: '', buildWidth: 1.18, hasFrontPouch: true, hasHammerLoop: true, weathering: 'worn', scale: 1.2 } },
        night_or_state: { label: 'Glowing Forge Sigil', values: { colorway: 'smutty_charcoal', accentColor: '#FF9E2C', buildWidth: 1.0, hasFrontPouch: true, hasHammerLoop: false, weathering: 'subtle', scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Workman', values: { colorway: 'rust_forged', accentColor: '#00E5FF', buildWidth: 0.94, hasFrontPouch: true, hasHammerLoop: false, weathering: 'subtle', scale: 1.0 } }
    },
    relatedAssets: ['forge_anvil_station', 'heavy_sledge_hammer', 'metal_ore_crucible', 'blacksmith_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heavy_tan', 'smutty_charcoal', 'rust_forged'], 'heavy_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const hasFrontPouch = options.hasFrontPouch !== undefined ? Boolean(options.hasFrontPouch) : true;
    const hasHammerLoop = options.hasHammerLoop !== undefined ? Boolean(options.hasHammerLoop) : true;
    const weathering = pick(options.weathering, ['none', 'subtle', 'worn'], 'subtle');
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, hasFrontPouch, hasHammerLoop, weathering, scale: S });

    const PALETTES = {
        heavy_tan: { leather: '#9C6B3F', trim: '#5A3A22', metal: '#B8C4D0', glow: '#FF9E2C' },
        smutty_charcoal: { leather: '#3A414A', trim: '#1F2430', metal: '#8E99A8', glow: '#FF3B6B' },
        rust_forged: { leather: '#6E4726', trim: '#3A2112', metal: '#D4A24C', glow: '#00E5FF' }
    };

    const pal = PALETTES[colorway] || PALETTES.heavy_tan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronH: 0.58 * S,
        apronW: 0.28 * S * buildWidth,
        apronD: 0.18 * S,
        thickness: 0.012 * S,
        pouchW: 0.16 * S * buildWidth,
        pouchH: 0.10 * S,
        pouchD: 0.038 * S,
        buckleSize: 0.034 * S
    });

    const matBaseLeather = makeMat('mat_apron_leather', 'primary_surface', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'leather',
        weathering
    });
    const matStrapLeather = makeMat('mat_apron_straps', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matHardware = makeMat('mat_apron_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88,
        hdrClearcoat: 0.28
    });
    const matGlow = makeMat('mat_apron_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: weathering === 'worn' ? 0.95 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heavy_tan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_apron_leather) matByName.mat_apron_leather.color.set(p.leather);
        if (matByName.mat_apron_straps) matByName.mat_apron_straps.color.set(p.trim);
        if (matByName.mat_apron_metal) matByName.mat_apron_metal.color.set(p.metal);
        if (matByName.mat_apron_glow) {
            matByName.mat_apron_glow.color.set(g);
            setDayEmissive(matByName.mat_apron_glow, g, 0.25);
            setNightEmissive(matByName.mat_apron_glow, g, 1.25);
        }
    });

    const rootGroup = markNamedPart(new THREE.Group());
    animGroup.add(rootGroup);

    const clr = evalWearableClearance('backpack', {
        headH: 0.42 * S,
        fitClearance: 1.05,
        buildWidth,
        pauldronsTier: 1
    });

    // Melaraskan pangkalan torso conformed untuk membina apron yang melekap kemas
    const dummyTorsoSpec = createHumanoidTorsoSpec({
        torsoH: 0.44 * S,
        buildWidth,
        chestRx: 0.17 * S * buildWidth,
        chestRz: 0.12 * S
    });

    // Hub Pangkalan Atas (Leher Apron)
    const topClaspPivot = markNamedPart(
        K.makeOffsetGroup(rootGroup, 'collar_clasp_pivot', {
            pos: [0, 1.15 * S, -0.02 * S]
        })
    );
    registerJoint(topClaspPivot, {
        role: 'accessory_anchor',
        kind: 'rigid_pivot',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 10], z: [-5, 5] }
    });

    // Geometri Utama Apron (Hadapan Torso & Labuh ke peha)
    // S-curved tapered beveled shield untuk visual kepingan apron tebal chunky
    const apronPoints = [
        [-0.09 * S * buildWidth, 0.29 * S],  // Kiri Atas
        [0.09 * S * buildWidth, 0.29 * S],   // Kanan Atas
        [0.13 * S * buildWidth, 0.12 * S],   // Flank Pinggang
        [0.14 * S * buildWidth, -0.29 * S],  // Labuh Bawah Kanan
        [-0.14 * S * buildWidth, -0.29 * S], // Labuh Bawah Kiri
        [-0.13 * S * buildWidth, 0.12 * S]   // Flank Pinggang Balik
    ];

    const apronGeo = makeBeveledExtrude(apronPoints, L.thickness, 0.010 * S, {
        axis: 'z',
        cornerRadius: 0.02 * S,
        bevelSegments: 3,
        smoothBevel: true
    });
    
    // Alihkan geometri ke hadapan torso sedikit (clearing mannequin chest)
    const apronMesh = makeMesh('apron_body', apronGeo, matBaseLeather);
    apronMesh.position.set(0, -0.15 * S, clr.torsoDepth * 0.48 + 0.008 * S);
    topClaspPivot.add(apronMesh);
    apronGeo.dispose();

    // Trim Sisi & Bucu Atas (Kontras Kulit Gelap)
    const trimPoints = [
        [-0.088 * S * buildWidth, 0.285 * S],
        [0.088 * S * buildWidth, 0.285 * S],
        [0.128 * S * buildWidth, 0.12 * S],
        [0.138 * S * buildWidth, -0.285 * S],
        [-0.138 * S * buildWidth, -0.285 * S]
    ];
    const trimGeo = makeBeveledExtrude(trimPoints, 0.004 * S, 0.004 * S, {
        axis: 'z',
        cornerRadius: 0.02 * S,
        bevelSegments: 2,
        smoothBevel: true
    });
    const trimMesh = makeMesh('apron_trim', trimGeo, matStrapLeather);
    trimMesh.position.set(0, -0.15 * S, clr.torsoDepth * 0.48 + 0.0125 * S);
    topClaspPivot.add(trimMesh);
    trimGeo.dispose();

    // Tali Bahu (Conformed Straps)
    // Tali kiri dan kanan bermula dari tepi leher atas apron melintasi bahu ke belakang
    const shoulderStrapLGeo = makeTorsoConformedStrap(
        dummyTorsoSpec,
        [-0.07 * S * buildWidth, 1.14 * S, 0.12 * S], // Mula depan
        [-0.08 * S * buildWidth, 1.05 * S, -0.12 * S], // Tamat belakang
        { mode: 'over_shoulder', strapWidth: 0.024 * S, clearance: 0.008 * S }
    );
    const strapLMesh = makeMesh('shoulder_strap_l', shoulderStrapLGeo, matStrapLeather);
    topClaspPivot.add(strapLMesh);
    shoulderStrapLGeo.dispose();

    const shoulderStrapRGeo = makeTorsoConformedStrap(
        dummyTorsoSpec,
        [0.07 * S * buildWidth, 1.14 * S, 0.12 * S],
        [0.08 * S * buildWidth, 1.05 * S, -0.12 * S],
        { mode: 'over_shoulder', strapWidth: 0.024 * S, clearance: 0.008 * S }
    );
    const strapRMesh = makeMesh('shoulder_strap_r', shoulderStrapRGeo, matStrapLeather);
    topClaspPivot.add(strapRMesh);
    shoulderStrapRGeo.dispose();

    // Tali Pinggang Belakang
    const waistStrapGeo = makeTorsoConformedStrap(
        dummyTorsoSpec,
        [-0.12 * S * buildWidth, 0.95 * S, 0.11 * S],
        [0.12 * S * buildWidth, 0.95 * S, -0.12 * S],
        { mode: 'cross_chest', strapWidth: 0.022 * S, clearance: 0.006 * S }
    );
    const waistStrapMesh = makeMesh('waist_strap', waistStrapGeo, matStrapLeather);
    topClaspPivot.add(waistStrapMesh);
    waistStrapGeo.dispose();

    // Struktur Pilihan: Pouch Hadapan (Front Pocket)
    if (hasFrontPouch) {
        const pouchGeo = makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.008 * S, 2, 2.2);
        const pouchMesh = makeMesh('apron_pouch', pouchGeo, matBaseLeather);
        // Letakkan di bahagian bawah tengah apron
        pouchMesh.position.set(0, -0.22 * S, clr.torsoDepth * 0.48 + 0.024 * S);
        
        // Tambahan plat logam atau lencana glowing di tengah poket
        const badgeGeo = makeRoundedBox(0.04 * S, 0.04 * S, 0.008 * S, 0.004 * S, 2, 2.0);
        const badgeMesh = makeMesh('pouch_badge', badgeGeo, matGlow);
        badgeMesh.position.set(0, 0, L.pouchD * 0.5 + 0.002 * S);
        pouchMesh.add(badgeMesh);
        badgeGeo.dispose();

        topClaspPivot.add(pouchMesh);
        pouchGeo.dispose();
    }

    // Struktur Pilihan: Hammer Loop (Gelung Tukul) di bahagian sisi apron
    if (hasHammerLoop) {
        // Gelung kulit di bahagian pinggang kanan (local -X / +X)
        const loopPts = [
            [-0.015 * S, 0.04 * S],
            [0.015 * S, 0.04 * S],
            [0.022 * S, -0.04 * S],
            [-0.022 * S, -0.04 * S]
        ];
        const loopGeo = makeBeveledExtrude(loopPts, 0.038 * S, 0.004 * S, {
            axis: 'x',
            cornerRadius: 0.004 * S,
            bevelSegments: 2
        });
        const loopMesh = makeMesh('hammer_loop', loopGeo, matStrapLeather);
        loopMesh.position.set(L.apronW * 0.44, -0.16 * S, clr.torsoDepth * 0.48 + 0.015 * S);
        loopMesh.rotation.set(0.1, 0, -0.15);
        topClaspPivot.add(loopMesh);
        loopGeo.dispose();
    }

    // Perincian Rivet Logam & Buckle Kasar 1.5x (Chunky Details)
    const buckleGeo = makeRoundedBox(L.buckleSize, L.buckleSize * 0.8, 0.012 * S, 0.006 * S, 2, 2.0);
    
    // Buckle Tali Pinggang Belakang
    const buckleWaist = makeMesh('waist_buckle', buckleGeo, matHardware);
    buckleWaist.position.set(0.12 * S * buildWidth, 0.95 * S, -0.122 * S);
    topClaspPivot.add(buckleWaist);

    // Buckle Tali Bahu (Bahagian Hadapan Dada)
    for (const sgn of [-1, 1]) {
        const buckleShoulder = makeMesh(`shoulder_buckle_${sgn > 0 ? 'l' : 'r'}`, buckleGeo, matHardware);
        buckleShoulder.position.set(sgn * 0.075 * S * buildWidth, 1.10 * S, clr.torsoDepth * 0.48 + 0.015 * S);
        buckleShoulder.rotation.set(-0.2, 0, sgn * 0.1);
        topClaspPivot.add(buckleShoulder);
    }
    buckleGeo.dispose();

    // Rivet-rivet di penjuru atas apron
    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.006 * S, 8);
    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`rivet_top_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
        rivet.position.set(sgn * 0.08 * S * buildWidth, 0.12 * S, clr.torsoDepth * 0.48 + 0.014 * S);
        rivet.rotation.set(Math.PI * 0.5, 0, 0);
        topClaspPivot.add(rivet);
    }
    rivetGeo.dispose();

    // Sockets & Colliders untuk persediaan integrasi watak
    addSocket('attach_root', rootGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'backpack',
        hairOcclusion: 'none'
    });

    addAutoCollider(rootGroup, {
        name: 'col_apron_body',
        type: 'box',
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            apronHeight: Number(L.apronH.toFixed(4)),
            apronWidth: Number(L.apronW.toFixed(4)),
            apronThickness: Number(L.thickness.toFixed(4))
        }
    });
}