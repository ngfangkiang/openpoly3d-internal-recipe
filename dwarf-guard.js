// Asset: dwarf_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Guard — Vinyl Chibi Heavy Veteran (biped_humanoid, hybrid skinned beard braid & skirt)

export const meta = {
    id: 'dwarf_guard',
    name: 'Dwarf Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'guard', 'veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhold_steel', options: ['ironhold_steel', 'bronze_thane', 'runeforge_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.04, max: 1.32, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'crested_helm', 'bare_veteran'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironhold Guard', values: { colorway: 'ironhold_steel', accentColor: '', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Off-Duty Scout', values: { colorway: 'ironhold_steel', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_veteran', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Thane Captain', values: { colorway: 'bronze_thane', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runeforge Watch', values: { colorway: 'runeforge_obsidian', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'crested_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crested Sentinel', values: { colorway: 'bronze_thane', accentColor: '#00E5FF', buildWidth: 1.13, pauldronsTier: 2, headgearStyle: 'crested_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_war_axe', 'runed_tower_shield', 'dwarven_forge_anvil', 'mountain_bastion_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        bakeConvexEdgeHighlight, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhold_steel', 'bronze_thane', 'runeforge_obsidian'], 'ironhold_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.20);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'crested_helm', 'bare_veteran'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironhold_steel: {
            armor: '#7B8796', brass: '#D4A24C', tunic: '#8E333E', leather: '#5A3A22',
            skin: '#F1C1A2', hair: '#9E4B28', horn: '#E6D6B8', sole: '#2B2F36', rune: '#00E5FF'
        },
        bronze_thane: {
            armor: '#9E7749', brass: '#E8BE62', tunic: '#2E5B7D', leather: '#4D331E',
            skin: '#F3C5A6', hair: '#C87832', horn: '#EFE4CE', sole: '#2C2824', rune: '#FF9E2C'
        },
        runeforge_obsidian: {
            armor: '#3B424E', brass: '#D99B3E', tunic: '#5C2B3A', leather: '#33251E',
            skin: '#EBB898', hair: '#5A606A', horn: '#D8CEBC', sole: '#1E2128', rune: '#FF6B2B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironhold_steel;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.215 * S,
        headRz: 0.20 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.62 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.29 * S,
        lowerLegLen: 0.29 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_dwarf_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'metal'
    });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_dwarf_horn', 'stone_mineral', { color: pal.horn, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matSole = makeMat('mat_dwarf_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.04 });
    const matBlush = makeMat('mat_dwarf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const chestRuneDecal = makeCanvasDecal('decal_chest_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B313B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.moveTo(cx - r * 0.36, cy - r * 0.18);
        ctx.lineTo(cx, cy - r * 0.50);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.18);
        ctx.moveTo(cx - r * 0.32, cy + r * 0.20);
        ctx.lineTo(cx + r * 0.32, cy - r * 0.10);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.42,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.1 : 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    const backCrestDecal = makeCanvasDecal('decal_back_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14);
        ctx.lineTo(w * 0.84, h * 0.36);
        ctx.lineTo(w * 0.72, h * 0.82);
        ctx.lineTo(cx, h * 0.90);
        ctx.lineTo(w * 0.28, h * 0.82);
        ctx.lineTo(w * 0.16, h * 0.36);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.08);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - w * 0.06, cy + h * 0.06, w * 0.12, h * 0.22);
    }, { size: 256, roughness: 0.34, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhold_steel;
        const rCol = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_armor) matByName.mat_dwarf_armor.color.set(p.armor);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(rCol);
            setDayEmissive(matByName.mat_dwarf_rune, rCol, 0.22);
            setNightEmissive(matByName.mat_dwarf_rune, rCol, 1.35);
        }
        if (matByName.decal_chest_rune) {
            setDayEmissive(matByName.decal_chest_rune, rCol, 0.18);
            setNightEmissive(matByName.decal_chest_rune, rCol, 1.1);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.08, hipFlare: 0.08
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.35);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('dwarf_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chainmail_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('iron_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, fracY] of [0.54, 0.72].entries()) {
        const ribY = L.torsoH * fracY;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.014 * S, ribY + 0.014 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        const ribMesh = markNamedPart(makeMesh(`lamellar_rib_${idx + 1}`, ribGeo, matBrass));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.008 * S);
    const rMed = 0.048 * S;
    const medGeo = makeLatheProfile([
        [0, 0], [rMed, 0], [rMed * 1.04, 0.008 * S], [rMed * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const chestMedallion = markNamedPart(makeMesh('rune_chest_medallion', medGeo, matBrass));
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();
    mountSurfaceDecal('chest_rune_decal', chestMedallion, chestRuneDecal, [rMed * 1.68, rMed * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('heavy_guard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.005 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const [idx, angDeg] of [-135, -55, 55, 135].entries()) {
        const sPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, (angDeg * Math.PI) / 180, 0.003 * S);
        const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const stud = makeMesh(`belt_stud_${idx + 1}`, studGeo, matBrass, false);
        stud.position.set(sPos[0], sPos[1], sPos[2]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, (38 * Math.PI) / 180, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, (-72 * Math.PI) / 180, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, (-16 * Math.PI) / 180, 0.016 * S);
    const claspGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.3);
    const bandolierClasp = makeMesh('bandolier_clasp', claspGeo, matBrass);
    bandolierClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(bandolierClasp);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, (-92 * Math.PI) / 180, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.094 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(pouchPos[0] - 0.014 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.044 * S, pouchPos[1] + 0.002 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S * buildWidth, 0.20 * S, 0.036 * S, 0.010 * S, 2, 2.3), 0.10);
    const dorsalPlate = markNamedPart(makeMesh('dorsal_runic_plate', backPlateGeo, matArmor));
    dorsalPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.008 * S));
    trunk.upperTorsoHost.add(dorsalPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('back_clan_crest_decal', dorsalPlate, backCrestDecal, [0.13 * S, 0.14 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const ribGeo = makeRoundedBox(0.022 * S, 0.18 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const rib = makeMesh(`dorsal_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
        rib.position.set(sgn * 0.072 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.020 * S));
        trunk.upperTorsoHost.add(rib);
        ribGeo.dispose();
    }

    const rPack = 0.044 * S;
    const packLen = 0.22 * S * buildWidth;
    const packGeo = makeLatheProfile([
        [0, -packLen * 0.5], [rPack * 0.88, -packLen * 0.5], [rPack, -packLen * 0.42],
        [rPack, packLen * 0.42], [rPack * 0.88, packLen * 0.5], [0, packLen * 0.5]
    ], 14);
    const backRoll = markNamedPart(makeMesh('back_bedroll_pack', packGeo, matTunic));
    backRoll.rotation.z = Math.PI * 0.5;
    backRoll.position.set(0, 0.14 * S, -(hipSlice.rz + 0.046 * S));
    trunk.torsoPivot.add(backRoll);
    packGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapGeo = new THREE.CylinderGeometry(rPack * 1.07, rPack * 1.07, 0.022 * S, 12);
        const strap = makeMesh(`bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
        strap.rotation.z = Math.PI * 0.5;
        strap.position.set(sgn * packLen * 0.28, 0.14 * S, -(hipSlice.rz + 0.046 * S));
        trunk.torsoPivot.add(strap);
        strapGeo.dispose();
    }

    const skirtPivot = makeBonePivot('skirt_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 35] }
    });
    const skirtGeo = makeSubdividedSheet(pelvisW * 0.78, 0.24 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.18, curveZ: -0.045 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('rear_mail_skirt', skirtGeo, matTunic, {
        boneCount: 2, bonePrefix: 'skirt', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot
    });
    skirtGeo.dispose();
    for (const [idx, b] of skirtRig.bones.entries()) {
        if (idx > 0) registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 32], z: [-14, 14] } });
    }

    const rNeck = 0.062 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.08, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [rNeck * 1.95, 0], [rNeck * 2.05, 0.018 * S], [rNeck * 1.55, 0.048 * S],
        [rNeck * 1.18, 0.056 * S], [0, 0.056 * S]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('iron_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('dwarf_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        blushGeo.scale(1.25, 0.72, 0.42);
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 32, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();

        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.012 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 23, 14, 0.015 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 36, 9, 0.011 * S);
        const browGeo = makeTaperedTube([
            [b0[0], b0[1] + L.headH * 0.46, b0[2]],
            [b1[0], b1[1] + L.headH * 0.46, b1[2]],
            [b2[0], b2[1] + L.headH * 0.46, b2[2]]
        ], [0.014 * S, 0.019 * S, 0.011 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`dwarf_brow_${tag}`, browGeo, matHair));
        browGeo.dispose();
    }

    const beardPts = [
        [0, L.headH * 0.25, L.headRz * 0.72],
        [0, L.headH * 0.10, L.headRz * 0.90],
        [0, -0.05 * S, L.headRz * 0.84],
        [0, -0.17 * S, L.headRz * 0.62]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.095 * S, 0.118 * S, 0.092 * S, 0.044 * S], 12, 10, {
        profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1]
    });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.018 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 22, -26, 0.024 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 44, -34, 0.020 * S);
        const m3 = [sgn * 0.13 * S, L.headH * 0.14, L.headRz * 0.68];
        const mustGeo = makeTaperedTube([
            [m0[0], m0[1] + L.headH * 0.46, m0[2]],
            [m1[0], m1[1] + L.headH * 0.46, m1[2]],
            [m2[0], m2[1] + L.headH * 0.46, m2[2]],
            m3
        ], [0.022 * S, 0.030 * S, 0.024 * S, 0.013 * S], 10, 8);
        const mustMesh = makeMesh(`dwarf_mustache_${tag}`, mustGeo, matHair);
        trunk.headPivot.add(mustMesh);
        mustGeo.dispose();
        extraBeardMeshes.push({ mesh: mustMesh, partRole: 'beard' });

        const sb0 = evalVinylHeadPoint(L.headH, sgn * 62, -10, 0.012 * S);
        const sb1 = evalVinylHeadPoint(L.headH, sgn * 52, -32, 0.016 * S);
        const sb2 = [sgn * 0.095 * S, 0.02 * S, L.headRz * 0.62];
        const sbGeo = makeTaperedTube([
            [sb0[0], sb0[1] + L.headH * 0.46, sb0[2]],
            [sb1[0], sb1[1] + L.headH * 0.46, sb1[2]],
            sb2
        ], [0.026 * S, 0.034 * S, 0.022 * S], 8, 8);
        const sbMesh = makeMesh(`dwarf_sidebeard_${tag}`, sbGeo, matHair);
        trunk.headPivot.add(sbMesh);
        sbGeo.dispose();
        extraBeardMeshes.push({ mesh: sbMesh, partRole: 'beard' });
    }

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, -0.09 * S, L.headRz * 0.72], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 30], z: [-20, 20] }
    });
    const braidRig = makeSkinnedTube('dwarf_beard_braid', [
        [0, 0.02 * S, 0],
        [0, -0.07 * S, 0.012 * S],
        [0, -0.16 * S, 0.008 * S],
        [0, -0.23 * S, -0.005 * S]
    ], [0.044 * S, 0.038 * S, 0.032 * S, 0.014 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
    });
    for (const [idx, b] of braidRig.bones.entries()) {
        if (idx > 0) registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 28], z: [-18, 18] } });
    }
    const rRing = 0.036 * S;
    const braidRingGeo = new THREE.CylinderGeometry(rRing, rRing * 0.96, 0.032 * S, 12);
    const braidRing = makeMesh('beard_braid_clasp', braidRingGeo, matBrass);
    braidRing.position.set(0, -0.05 * S, 0.002 * S);
    braidRig.tipBone.add(braidRing);
    braidRingGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: extraBeardMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_veteran', showCap: true
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'bare_veteran') {
        const circGeo = new THREE.TorusGeometry(L.headRx * 1.03, 0.015 * S, 8, 24);
        const circlet = markNamedPart(makeMesh('veteran_circlet', circGeo, matBrass));
        circlet.rotation.x = Math.PI * 0.5;
        circlet.position.set(0, L.headH * 0.72, 0);
        trunk.headPivot.add(circlet);
        circGeo.dispose();

        const cGemPos = evalVinylHeadPoint(L.headH, 0, 34, 0.022 * S);
        const cGemGeo = makeRoundedBox(0.030 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const cGem = makeMesh('circlet_gem', cGemGeo, matRune, false);
        cGem.position.set(cGemPos[0], cGemPos[1] + L.headH * 0.46, cGemPos[2]);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    } else {
        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            chinGuard: false,
            browPeak: 0.018 * S,
            browOverhang: 0.016 * S,
            crownRidge: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('dwarf_war_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browBandPts = [-58, -32, 0, 32, 58].map((az) => {
            const pt = evalVinylHeadPoint(L.headH, az, 23, 0.034 * S);
            return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
        });
        const browBandGeo = makeTaperedTube(browBandPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('helm_brow_band', browBandGeo, matBrass));
        browBandGeo.dispose();

        const nasalTop = evalVinylHeadPoint(L.headH, 0, 22, 0.042 * S);
        const nasalBot = evalVinylHeadPoint(L.headH, 0, -4, 0.040 * S);
        const nasalGeo = makeTaperedTube([
            [nasalTop[0], nasalTop[1] + L.headH * 0.46, nasalTop[2]],
            [nasalBot[0], nasalBot[1] + L.headH * 0.46, nasalBot[2]]
        ], [0.016 * S, 0.012 * S], 6, 6, { profile: 'rect', aspect: 0.65, normalHint: [0, 0, 1] });
        trunk.headPivot.add(makeMesh('helm_nasal_guard', nasalGeo, matBrass));
        nasalGeo.dispose();

        if (headgearStyle === 'horned_helm') {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const hBase = evalVinylHeadPoint(L.headH, sgn * 76, 42, 0.020 * S);
                const yOff = L.headH * 0.46;
                const hPts = [
                    [hBase[0], hBase[1] + yOff, hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, hBase[1] + yOff + 0.030 * S, hBase[2] + 0.010 * S],
                    [hBase[0] + sgn * 0.125 * S, hBase[1] + yOff + 0.095 * S, hBase[2] + 0.032 * S],
                    [hBase[0] + sgn * 0.095 * S, hBase[1] + yOff + 0.175 * S, hBase[2] + 0.048 * S]
                ];
                const hornGeo = makeTaperedTube(hPts, [0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S], 12, 10);
                trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn)));
                hornGeo.dispose();

                const rCollar = 0.039 * S;
                const collarGeo = new THREE.CylinderGeometry(rCollar * 0.90, rCollar * 1.06, 0.028 * S, 10);
                const collar = makeMesh(`helm_horn_collar_${tag}`, collarGeo, matBrass);
                collar.position.set(hBase[0] + sgn * 0.012 * S, hBase[1] + yOff + 0.006 * S, hBase[2]);
                collar.rotation.z = -sgn * 1.18;
                trunk.headPivot.add(collar);
                collarGeo.dispose();
            }
        } else {
            const crestPts = [
                [-0.08 * S, 0.0], [0.08 * S, 0.0], [0.11 * S, 0.075 * S], [0.0, 0.105 * S], [-0.11 * S, 0.068 * S]
            ];
            const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), 0.12);
            const crest = markNamedPart(makeMesh('helm_crest_fin', crestGeo, matBrass));
            crest.position.set(0, L.headH * 0.96, -0.01 * S);
            trunk.headPivot.add(crest);
            crestGeo.dispose();

            const plumePts = [
                [0, L.headH * 1.04, 0.04 * S],
                [0, L.headH * 1.07, -0.06 * S],
                [0, L.headH * 0.96, -0.17 * S],
                [0, L.headH * 0.72, -0.23 * S]
            ];
            const plumeGeo = makeTaperedTube(plumePts, [0.022 * S, 0.032 * S, 0.028 * S, 0.010 * S], 12, 8, {
                profile: 'blade_lock', aspect: 1.5, widthHint: [1, 0, 0]
            });
            trunk.headPivot.add(markNamedPart(makeMesh('helm_plume_tail', plumeGeo, matTunic)));
            plumeGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.85, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_sleeve_${side}`, sleeveGeo, matArmor));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matBrass));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const bossGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
            const boss = makeMesh(`pauldron_boss_${side}`, bossGeo, matBrass, false);
            boss.position.set(sgn * (pW * 0.44), 0.036 * S, 0);
            pPivot.add(boss);
            bossGeo.dispose();

            if (pauldronsTier >= 3) {
                const lGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.018 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.78 }), 0.10);
                const lMesh = makeMesh(`pauldron_lame_${side}`, lGeo, matBrass);
                lMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.68);
                lMesh.position.set(sgn * (pW * 0.58), -0.024 * S, 0);
                pPivot.add(lMesh);
                lGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.15, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_tasset_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.020 * S, 4.2, 2.8, { oval: 0.76 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeGuard.position.set(0, 0.005 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass, trim: matArmor
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.032 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.03 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}