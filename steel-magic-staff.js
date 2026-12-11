// Asset: steel_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged-steel arcane staff with counter-rotating astrolabe rings & volumetric core
// Pivot: grip-center [0,0,0], tip +Y, crown plane Y-Z, spine thickness X

export const meta = {
    id: 'steel_magic_staff',
    name: 'Steel Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'magic', 'arcane', 'steel', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.92, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Steel Sovereign', values: { rarity: 'epic', accentColor: '', staffLength: 1.72, crownWidth: 0.36, ringCount: 2, hasTassel: true, nightMode: false } },
        compact_min: { label: 'Apprentice Iron Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.28, ringCount: 0, hasTassel: false, nightMode: false } },
        grand_max: { label: 'Archmage Astral Halberd', values: { rarity: 'legendary', accentColor: '', staffLength: 1.92, crownWidth: 0.44, ringCount: 2, hasTassel: true, nightMode: false } },
        night_or_state: { label: 'Starlight Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.36, ringCount: 2, hasTassel: true, nightMode: true } },
        alt_silhouette: { label: 'Battle-Mage Pike', values: { rarity: 'legendary', accentColor: '#FF9E2C', staffLength: 1.64, crownWidth: 0.42, ringCount: 1, hasTassel: false, nightMode: false } }
    },
    relatedAssets: ['golden_vinyl_mage', 'arcane_spellbook_tome', 'crystal_mana_potion', 'magic_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.92, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.44, 0.36);
    const ringCount = clampInt(options.ringCount, 0, 2, 2);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, ringCount, hasTassel, nightMode });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', iron: '#3A414A', trim: '#8E99A8', grip: '#4A3222', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { steel: '#C2CEDB', iron: '#323844', trim: '#D4A24C', grip: '#5A3A22', tassel: '#2F6FD6', glow: '#00E5FF' },
        legendary: { steel: '#DCE4EC', iron: '#2C313A', trim: '#E0B254', grip: '#4E2E1E', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lowerLen = staffLength * 0.40;
    const upperShaftLen = staffLength * 0.30;
    const crownH = staffLength * 0.30;
    const collarY = upperShaftLen;
    const coreY = collarY + crownH * 0.50;
    const tipY = collarY + crownH;

    const L = strictLayout({
        staffLength, lowerLen, upperShaftLen, crownH, collarY, coreY, tipY,
        gripLen: 0.30, rGrip: 0.025, rShaft: 0.022, rButt: 0.044,
        crownW: crownWidth, crownThickX: 0.058,
        rRing1: crownWidth * 0.34, rRing2: crownWidth * 0.24, rCore: crownWidth * 0.145,
        ringCount, hasTassel
    });

    const matSteel = makeMat('mat_staff_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matTrim = makeMat('mat_staff_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_staff_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.20,
        depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_steel) matByName.mat_staff_steel.color.set(p.steel);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_trim) matByName.mat_staff_trim.color.set(p.trim);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_gem) {
            matByName.mat_staff_gem.color.set(g);
            setDayEmissive(matByName.mat_staff_gem, g, 0.42);
            setNightEmissive(matByName.mat_staff_gem, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.34 : 0.20;
            setDayEmissive(matByName.mat_staff_halo, g, 0.25);
            setNightEmissive(matByName.mat_staff_halo, g, 0.95);
        }
    });

    // 1. Ergonomic Primary Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: 1.0, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Steel Shaft, Offhand Leather Wrap & Heavy Counterweight Butt Finial
    const lowerTopY = gripRes.pommelBottomY + 0.02;
    const lowerBotY = -L.lowerLen;
    const buttY = lowerBotY + 0.13;
    const lowerShaftGeo = makeLatheProfile([
        [0, buttY - 0.01], [L.rShaft * 0.95, buttY - 0.01], [L.rShaft * 1.15, buttY + 0.03],
        [L.rShaft * 0.88, buttY + 0.08], [L.rShaft * 0.96, -0.34], [L.rShaft * 1.05, -0.22],
        [L.rShaft * 1.18, lowerTopY - 0.02], [L.rShaft * 0.95, lowerTopY + 0.01], [0, lowerTopY + 0.01]
    ], 14, null, 35);
    animGroup.add(markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matSteel)));
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, -0.34, -0.19, {
        turns: 4.5, thickness: 0.006, width: 0.020, embed: 0.002, profile: 'strap'
    });
    animGroup.add(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lowerBotY], [L.rButt * 0.35, lowerBotY + 0.035], [L.rButt * 0.88, lowerBotY + 0.078],
        [L.rButt, buttY - 0.025], [L.rShaft * 1.38, buttY + 0.018], [L.rShaft * 1.15, buttY + 0.042], [0, buttY + 0.042]
    ], 12, null, 32), 0.12);
    animGroup.add(markNamedPart(makeMesh('staff_butt_counterweight', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012, -0.055], [0.048, -0.010], [0.042, 0.042], [0.016, 0.062], [0.008, 0.050]
    ], 0.014, 0.004, { axis: 'x', cornerRadius: 0.005, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`staff_butt_fin_${i + 1}`, buttFinGeo, matTrim);
        fin.position.set(0, lowerBotY + 0.075, 0);
        fin.rotation.y = i * Math.PI * 0.5;
        animGroup.add(fin);
    }
    buttFinGeo.dispose();

    // 3. Upper Fluted Steel Shaft, Structural Iron Spine & Reinforced Ribs
    const upperBotY = gripRes.topY - 0.02;
    const upperShaftGeo = makeLatheProfile([
        [0, upperBotY], [L.rShaft * 1.12, upperBotY], [L.rShaft * 1.02, upperBotY + 0.06],
        [L.rShaft * 1.10, L.collarY * 0.55], [L.rShaft * 1.32, L.collarY - 0.055],
        [L.rShaft * 1.56, L.collarY + 0.015], [0, L.collarY + 0.015]
    ], 14, null, 35);
    animGroup.add(markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matSteel)));
    upperShaftGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.018], [L.rShaft * 1.48, -0.018], [L.rShaft * 1.62, 0], [L.rShaft * 1.48, 0.018], [0, 0.018]
    ], 12, null, 30);
    for (const [idx, by] of [upperBotY + 0.08, L.collarY - 0.12].entries()) {
        const band = makeMesh(`staff_shaft_band_${idx + 1}`, bandGeo, matTrim);
        band.position.set(0, by, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.rShaft * 0.72, 0], [L.rShaft * 1.52, 0.03], [L.rShaft * 1.58, 0.15], [L.rShaft * 0.85, 0.19]
    ], 0.013, 0.0035, { axis: 'x', cornerRadius: 0.004, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`staff_upper_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(0, L.collarY - 0.21, 0);
        rib.rotation.y = i * Math.PI * 0.5 + Math.PI * 0.25;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Sculpted Steel Gorget Plaque & Dual-Sided 512px Arcane Crest Decals
    const gorgetY = L.collarY - 0.042;
    const gorgetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.05, 0.092, 0.118, 0.014, 2, 2.5), 0.14);
    const gorgetMesh = markNamedPart(makeMesh('staff_neck_gorget', gorgetGeo, matIron));
    gorgetMesh.position.set(0, gorgetY, 0);
    animGroup.add(gorgetMesh);
    gorgetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_staff_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.63, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.37, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });
    mountSurfaceDecal('staff_crest_l', gorgetMesh, crestMat, [0.068, 0.068], { face: '+x', surfaceOffset: 0.0045, parent: animGroup });
    mountSurfaceDecal('staff_crest_r', gorgetMesh, crestMat, [0.068, 0.068], { face: '-x', surfaceOffset: 0.0045, parent: animGroup });

    // 5. Bold Forged-Steel Arcane Crown (Calyx Guard + Asymmetric Swept Prongs + Iron Core Backing + Apex Spire)
    const hw = L.crownW * 0.5;
    const calyxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.96, 0.055], [-hw * 0.62, -0.025], [0, -0.048],
        [hw * 0.62, -0.025], [hw * 0.96, 0.055], [hw * 0.78, 0.095],
        [hw * 0.36, 0.052], [0, 0.072], [-hw * 0.36, 0.052], [-hw * 0.78, 0.095]
    ], L.crownThickX * 1.12, 0.011, { axis: 'x', cornerRadius: 0.012, bevelSegments: 2 }), 0.15);
    const calyxMesh = markNamedPart(makeMesh('staff_crown_calyx', calyxGeo, matTrim));
    calyxMesh.position.set(0, L.collarY + 0.022, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const prongH = L.crownH * 0.82;
    const makeProngPts = (asymScale) => [
        [hw * 0.44, 0.02],
        [hw * 0.96 * asymScale, prongH * 0.26],
        [hw * 1.06 * asymScale, prongH * 0.58],
        [hw * 0.62, prongH * 0.90],
        [hw * 0.18, prongH * 1.02],
        [hw * 0.46, prongH * 0.76],
        [hw * 0.70 * asymScale, prongH * 0.52],
        [hw * 0.62 * asymScale, prongH * 0.26],
        [hw * 0.26, 0.04]
    ];
    for (const [sideTag, sz, asym] of [['fwd', 1, 1.05], ['aft', -1, 0.96]]) {
        const pts = makeProngPts(asym).map(([u, v]) => [u * sz, v]);
        if (sz < 0) pts.reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.crownThickX * 0.84, 0.009, {
            axis: 'x', cornerRadius: 0.010, bevelSegments: 2
        }), 0.16);
        const prongMesh = markNamedPart(makeMesh(`staff_steel_prong_${sideTag}`, prongGeo, matSteel));
        prongMesh.position.set(0, L.collarY + 0.032, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const backPts = [
            [hw * 0.52 * sz, prongH * 0.14],
            [hw * 0.86 * asym * sz, prongH * 0.36],
            [hw * 0.82 * asym * sz, prongH * 0.60],
            [hw * 0.62 * asym * sz, prongH * 0.54],
            [hw * 0.66 * asym * sz, prongH * 0.34],
            [hw * 0.38 * sz, prongH * 0.16]
        ];
        if (sz < 0) backPts.reverse();
        const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, L.crownThickX * 0.96, 0.005, {
            axis: 'x', cornerRadius: 0.006, bevelSegments: 2
        }), 0.12);
        const backMesh = makeMesh(`staff_prong_brace_${sideTag}`, backGeo, matIron);
        backMesh.position.set(0, L.collarY + 0.032, 0);
        animGroup.add(backMesh);
        backGeo.dispose();

        const runeGeo = makeFaceted(makeRoundedBox(L.crownThickX * 0.98, 0.036, 0.018, 0.004, 1, 2.2));
        const runeMesh = makeMesh(`staff_prong_rune_${sideTag}`, runeGeo, matGem, false);
        runeMesh.position.set(0, L.collarY + 0.032 + prongH * 0.44, sz * hw * 0.80 * asym);
        animGroup.add(runeMesh);
        runeGeo.dispose();
    }

    // Asymmetric Arcane Side Fin on +Z Prong for Hero Silhouette Breakup
    const sideFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hw * 0.82, prongH * 0.48], [hw * 1.24, prongH * 0.66], [hw * 1.12, prongH * 0.78], [hw * 0.74, prongH * 0.66]
    ], L.crownThickX * 0.46, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 2 }), 0.15);
    const sideFin = makeMesh('staff_crown_crest_vane', sideFinGeo, matTrim);
    sideFin.position.set(0, L.collarY + 0.032, 0);
    animGroup.add(sideFin);
    sideFinGeo.dispose();

    // Chunky Domed Brass Rivets along Calyx & Crown Shoulders
    const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`staff_calyx_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.crownThickX * 0.56), L.collarY + 0.044, sz * (hw * 0.66));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Apex Steel Finial Spire above Crown Arch
    const apexBaseY = L.collarY + 0.032 + prongH * 0.92;
    const apexLen = Math.max(0.11, L.tipY - apexBaseY);
    const apexCollarGeo = makeRoundedBox(L.crownThickX * 0.76, 0.046, 0.072, 0.010, 2, 2.5);
    const apexCollar = makeMesh('staff_apex_collar', apexCollarGeo, matTrim);
    apexCollar.position.set(0, apexBaseY, 0);
    animGroup.add(apexCollar);
    apexCollarGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeDiamondBlade(apexLen, 0.056, 0.068, 0.036, 0.58), 0.16);
    const spireMesh = markNamedPart(makeMesh('staff_apex_spire', spireGeo, matSteel));
    spireMesh.position.set(0, apexBaseY + 0.012, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // 6. Counter-Rotating Steel Astrolabe Rings (Structure Knob: ringCount 0..2)
    const buildRingContour = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    if (L.ringCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const r1Out = buildRingContour(L.rRing1, 20);
        const r1In = buildRingContour(L.rRing1 * 0.78, 20).reverse();
        const ring1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(r1Out, 0.022, 0.004, {
            axis: 'x', holes: [r1In], bevelSegments: 2
        }), 0.14);
        const ring1Mesh = makeMesh('staff_gyro_ring_outer', ring1Geo, matSteel);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const lugGeo = makeRoundedBox(0.028, 0.024, 0.024, 0.005, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const lug = makeMesh(`staff_ring1_lug_${i + 1}`, lugGeo, matTrim);
            lug.position.set(0, Math.sin(a) * L.rRing1 * 0.98, Math.cos(a) * L.rRing1 * 0.98);
            lug.userData.allowFloat = true;
            ring1Pivot.add(lug);
        }
        lugGeo.dispose();
    }

    if (L.ringCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const r2Out = buildRingContour(L.rRing2, 18);
        const r2In = buildRingContour(L.rRing2 * 0.76, 18).reverse();
        const ring2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(r2Out, 0.016, 0.003, {
            axis: 'z', holes: [r2In], bevelSegments: 2
        }), 0.14);
        const ring2Mesh = makeMesh('staff_gyro_ring_inner', ring2Geo, matTrim);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // 7. Volumetric Arcane Crystal Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 1.4 }
    }));
    const rawCrystalGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCrystalGeo.scale(0.86, 1.42, 0.86);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.18);
    const corePair = makeVolumetricShellPair('staff_arcane_core', crystalGeo, matGem, matHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    // 8. Optional Skinned Arcane Ribbon Tassel (<= 0.15m) anchored under Gorget Collar
    if (L.hasTassel && roleProfile.enableTasselOrPlume !== false) {
        const ringAnchorZ = -0.058;
        const ringAnchorY = gorgetY - 0.036;
        const claspGeo = new THREE.TorusGeometry(0.018, 0.0055, 6, 12);
        const claspRing = makeMesh('staff_tassel_ring', claspGeo, matTrim);
        claspRing.position.set(0, ringAnchorY, ringAnchorZ);
        claspRing.rotation.y = Math.PI * 0.5;
        animGroup.add(claspRing);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringAnchorY - 0.008, ringAnchorZ - 0.004], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_arcane_tassel', [
            [0, 0, 0], [0.006, -0.072, -0.014], [0.012, -0.148, -0.022]
        ], [0.018, 0.026, 0.009], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.26, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, apexBaseY + 0.012 + apexLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addCollider({
        name: 'col_staff_shaft', type: 'capsule', parentNode: animGroup,
        center: [0, (L.collarY + lowerBotY) * 0.5, 0],
        radius: 0.048, height: L.collarY - lowerBotY, axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_staff_crown', type: 'box', parentNode: animGroup,
        center: [0, L.coreY, 0],
        halfExtents: [L.crownThickX * 0.75, L.crownH * 0.52, L.crownW * 0.56], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}