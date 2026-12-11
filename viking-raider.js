// Asset: viking_raider | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Conformed Norse armor, sculpted beard/braids, 3 headgear modes, tiered pauldrons

export const meta = {
    id: 'viking_raider',
    name: 'Viking Raider',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'viking', 'nordic', 'warrior', 'raider', 'fantasy', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_iron', options: ['fjord_iron', 'blood_jarl', 'frost_wolf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'spangenhelm', 'braided_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fjord Raider',
            values: { colorway: 'fjord_iron', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Skirmisher',
            values: { colorway: 'fjord_iron', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'braided_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jarl Warlord',
            values: { colorway: 'blood_jarl', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Frost Berserker',
            values: { colorway: 'frost_wolf', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'spangenhelm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Iron Vanguard',
            values: { colorway: 'blood_jarl', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'spangenhelm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_bearded_axe', 'nordic_round_shield', 'viking_longhouse', 'nordic_war_longship'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_iron', 'blood_jarl', 'frost_wolf'], 'fjord_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'spangenhelm', 'braided_bare'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        fjord_iron: {
            tunic: '#2F5E7A', leather: '#5A3A22', fur: '#8E8478', iron: '#525964',
            brass: '#D4A24C', skin: '#F2C1A0', hair: '#9E4B28', horn: '#E6D6B8',
            wood: '#7A512E', rune: '#FF9E2C', eye: '#3B78B8'
        },
        blood_jarl: {
            tunic: '#9E2F3A', leather: '#4A2B1B', fur: '#46413E', iron: '#3A414A',
            brass: '#E2B04A', skin: '#F0BC9A', hair: '#3B2820', horn: '#DFCEAE',
            wood: '#6E4726', rune: '#FF5A36', eye: '#C47B2B'
        },
        frost_wolf: {
            tunic: '#324B6E', leather: '#3B3642', fur: '#D8E0E8', iron: '#7C8A9A',
            brass: '#B8C4D0', skin: '#EBC2AA', hair: '#C8A878', horn: '#EAE4D8',
            wood: '#5E4B3C', rune: '#00E5FF', eye: '#38B6E8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.fjord_iron;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_viking_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matBlush = makeMat('mat_viking_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matTunic = makeMat('mat_viking_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_viking_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_viking_fur', 'secondary_trim', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth' });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.2 });
    const matBrass = makeMat('mat_viking_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_viking_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matHorn = makeMat('mat_viking_horn', 'organic_skin', { color: pal.horn, roughness: 0.52, metalness: 0.02, microKind: 'horn_bone' });
    const matWood = makeMat('mat_viking_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matRune = makeMat('mat_viking_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matDecalKnot = makeCanvasDecal('decal_viking_knot', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            const ox = cx + Math.cos(ang) * rOuter * 0.16;
            const oy = cy + Math.sin(ang) * rOuter * 0.16;
            ctx.beginPath();
            for (let v = 0; v < 3; v++) {
                const va = ang + (v * Math.PI * 2) / 3;
                const px = ox + Math.cos(va) * rOuter * 0.42;
                const py = oy + Math.sin(va) * rOuter * 0.42;
                if (v === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25, nightEmissive: runeHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_iron;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_viking_tunic) matByName.mat_viking_tunic.color.set(p.tunic);
        if (matByName.mat_viking_leather) matByName.mat_viking_leather.color.set(p.leather);
        if (matByName.mat_viking_fur) matByName.mat_viking_fur.color.set(p.fur);
        if (matByName.mat_viking_iron) matByName.mat_viking_iron.color.set(p.iron);
        if (matByName.mat_viking_brass) matByName.mat_viking_brass.color.set(p.brass);
        if (matByName.mat_viking_hair) matByName.mat_viking_hair.color.set(p.hair);
        if (matByName.mat_viking_skin) matByName.mat_viking_skin.color.set(p.skin);
        if (matByName.mat_viking_horn) matByName.mat_viking_horn.color.set(p.horn);
        if (matByName.mat_viking_wood) matByName.mat_viking_wood.color.set(p.wood);
        if (matByName.mat_viking_rune) {
            matByName.mat_viking_rune.color.set(r);
            setDayEmissive(matByName.mat_viking_rune, r, 0.22);
            setNightEmissive(matByName.mat_viking_rune, r, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetFrontGeo = makeRoundedBox(pelvisW * 0.44, 0.15 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.92);
    const tassetFront = makeMesh('tasset_front', tassetFrontGeo, matTunic);
    tassetFront.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.008 * S);
    tassetFront.rotation.x = -0.10;
    trunk.hipsPivot.add(tassetFront);
    tassetFrontGeo.dispose();

    const tassetBackGeo = makeRoundedBox(pelvisW * 0.54, 0.14 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.94);
    const tassetBack = makeMesh('tasset_back', tassetBackGeo, matFur);
    tassetBack.position.set(0, -0.02 * S, -(pelvisD * 0.5 + 0.008 * S));
    tassetBack.rotation.x = 0.10;
    trunk.hipsPivot.add(tassetBack);
    tassetBackGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('viking_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('viking_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const brigandineGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const brigandine = markNamedPart(makeMesh('viking_brigandine', brigandineGeo, matIron));
    brigandine.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(brigandine);
    brigandineGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('viking_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleRuneGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const buckleRune = makeMesh('belt_buckle_rune', buckleRuneGeo, matRune, false);
    buckleRune.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleRune);
    buckleRuneGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.012 * S, 8);
    for (const angDeg of [-140, -65, 65, 140]) {
        const ang = (angDeg * Math.PI) / 180;
        const p = torsoSpec.evalOuterSurfaceAt(0.098 * S, ang, 0.002 * S);
        const stud = makeMesh(`belt_stud_${angDeg < 0 ? 'r' : 'l'}_${Math.abs(angDeg)}`, studGeo, matBrass, false);
        stud.position.set(p[0], p[1], p[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(stud);
    }
    studGeo.dispose();

    // Hero Asymmetry #1: Diagonal leather bandolier strap + brass brooch & wolf-fang charm
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('viking_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.24, 0.014 * S);
    const broochGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, 0.016 * S], [0, 0.018 * S]], 14);
    const chestBrooch = makeMesh('chest_brooch', broochGeo, matBrass);
    chestBrooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    chestBrooch.rotation.set(Math.PI * 0.5, 0.16, 0);
    trunk.upperTorsoHost.add(chestBrooch);
    broochGeo.dispose();
    mountSurfaceDecal('chest_knot_decal', chestBrooch, matDecalKnot, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Hero Asymmetry #2: Right hip leather satchel + left hip drinking horn
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.032 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.024 * S, pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const hornAnchor = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.56, 0.026 * S);
    const drinkHornGeo = makeTaperedTube([
        [0, 0.03 * S, 0],
        [0.018 * S, -0.04 * S, -0.025 * S],
        [0.012 * S, -0.105 * S, -0.068 * S],
        [-0.006 * S, -0.135 * S, -0.115 * S]
    ], [0.028 * S, 0.022 * S, 0.013 * S, 0.004 * S], 14, 10);
    const drinkHorn = markNamedPart(makeMesh('drinking_horn_l', drinkHornGeo, matHorn));
    drinkHorn.position.set(hornAnchor[0], hornAnchor[1], hornAnchor[2]);
    trunk.torsoPivot.add(drinkHorn);
    drinkHornGeo.dispose();

    const drinkRimGeo = new THREE.CylinderGeometry(0.030 * S, 0.029 * S, 0.018 * S, 10);
    const drinkRim = makeMesh('drinking_horn_rim', drinkRimGeo, matBrass, false);
    drinkRim.position.set(hornAnchor[0], hornAnchor[1] + 0.028 * S, hornAnchor[2]);
    trunk.torsoPivot.add(drinkRim);
    drinkRimGeo.dispose();

    // Fur Wolf-Pelt Mantle framing shoulders and back-3/4 silhouette
    const furPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const ang = (0.36 + u * 1.28) * Math.PI;
        const yOff = L.torsoH * (0.86 + Math.sin(u * Math.PI) * 0.06);
        const p = torsoSpec.evalOuterSurfaceAt(yOff, ang, 0.026 * S);
        furPts.push([p[0], trunk.toUpperTorsoY(p[1]), p[2]]);
    }
    const furMantleGeo = makeTaperedTube(furPts, [
        0.038 * S, 0.056 * S, 0.066 * S, 0.072 * S, 0.074 * S, 0.076 * S,
        0.074 * S, 0.072 * S, 0.066 * S, 0.056 * S, 0.038 * S
    ], 20, 10, { profile: 'round' });
    const furMantle = markNamedPart(makeMesh('fur_mantle_collar', furMantleGeo, matFur));
    trunk.upperTorsoHost.add(furMantle);
    furMantleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tuftGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: sgn > 0 ? 11 : 23 });
        const tuft = makeMesh(`fur_mantle_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matFur);
        tuft.position.set(sgn * L.torsoW * 0.44, trunk.toUpperTorsoY(L.torsoH * 0.84), -L.torsoD * 0.28);
        trunk.upperTorsoHost.add(tuft);
        tuftGeo.dispose();
    }

    // Back-3/4 Focal Anchor: Dorsal iron spine plate + Norse knotwork medallion
    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.008 * S);
    const backPlateGeo = makeRoundedBox(0.14 * S * buildWidth, 0.18 * S, 0.028 * S, 0.010 * S, 2, 2.4, 0.88);
    const backPlate = markNamedPart(makeMesh('dorsal_spine_plate', backPlateGeo, matWood));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backBossGeo = makeLatheProfile([[0, 0], [0.054 * S, 0], [0.058 * S, 0.008 * S], [0.050 * S, 0.018 * S], [0, 0.020 * S]], 16);
    const backBoss = makeMesh('dorsal_knot_boss', backBossGeo, matIron);
    backBoss.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.018 * S);
    backBoss.rotation.set(-Math.PI * 0.5, 0, 0);
    trunk.upperTorsoHost.add(backBoss);
    backBossGeo.dispose();
    mountSurfaceDecal('dorsal_knot_decal', backBoss, matDecalKnot, [0.088 * S, 0.088 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Neck & Head
    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('viking_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();

        const browGeo = makeRoundedBox(0.058 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.3);
        const brow = makeMesh(`brow_${tag}`, browGeo, matHair);
        snapToSurface(brow, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: 11, normalOffset: 0.004 * S, rollDeg: -sgn * 10
        });
        browGeo.dispose();
    }

    // Sculpted Viking Beard + Mustache + Twin Chin Braids
    const beardGeo = makeSmoothBlob(0.118 * S, { wSeg: 14, hSeg: 12, amp: 0.10, freq: 2.6, scaleX: 1.24, scaleY: 1.05, scaleZ: 0.88, seed: 7 });
    const beardMain = markNamedPart(makeMesh('viking_beard_main', beardGeo, matHair));
    const chinPt = evalVinylHeadPoint(L.headH, 0, -46, 0.012 * S);
    beardMain.position.set(chinPt[0], L.headH * 0.46 + chinPt[1] - 0.032 * S, chinPt[2] + 0.012 * S);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const mouthPt = evalVinylHeadPoint(L.headH, 0, -24, 0.014 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stacheGeo = makeTaperedTube([
            [sgn * 0.006 * S, 0, 0],
            [sgn * 0.045 * S, -0.008 * S, -0.006 * S],
            [sgn * 0.088 * S, -0.036 * S, -0.026 * S]
        ], [0.022 * S, 0.020 * S, 0.009 * S], 10, 8);
        const stache = makeMesh(`viking_mustache_${tag}`, stacheGeo, matHair);
        stache.position.set(mouthPt[0], L.headH * 0.46 + mouthPt[1], mouthPt[2]);
        trunk.headPivot.add(stache);
        stacheGeo.dispose();

        const braidGeo = makeTaperedTube([
            [sgn * 0.044 * S, -0.02 * S, 0.018 * S],
            [sgn * 0.048 * S, -0.095 * S, 0.026 * S],
            [sgn * 0.042 * S, -0.155 * S, 0.020 * S]
        ], [0.024 * S, 0.018 * S, 0.009 * S], 10, 8);
        const braid = makeMesh(`beard_braid_${tag}`, braidGeo, matHair);
        braid.position.set(chinPt[0], L.headH * 0.46 + chinPt[1] - 0.055 * S, chinPt[2] + 0.018 * S);
        trunk.headPivot.add(braid);
        braidGeo.dispose();

        const ringGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.018 * S, 8);
        const ring = makeMesh(`beard_ring_${tag}`, ringGeo, matBrass, false);
        ring.position.set(chinPt[0] + sgn * 0.046 * S, L.headH * 0.46 + chinPt[1] - 0.165 * S, chinPt[2] + 0.042 * S);
        trunk.headPivot.add(ring);
        ringGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle === 'none' ? 'stoic_line' : 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    // Headgear Variations (Structure Knob)
    if (headgearStyle === 'horned_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'dome_helm', crownExpand: 1.08, sideExpand: 1.07, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 60, faceTopElevDeg: 22,
            brimWidth: 0.012 * S, crownRidge: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('viking_horned_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalPt = evalVinylHeadPoint(L.headH, 0, 12, 0.028 * S);
        const nasalGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.018 * S, 0.005 * S, 2, 2.4, 0.82);
        const nasal = makeMesh('helm_nasal_guard', nasalGeo, matBrass);
        nasal.position.set(0, L.headH * 0.46 + nasalPt[1] - 0.012 * S, nasalPt[2]);
        trunk.headPivot.add(nasal);
        nasalGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 76, 36, 0.012 * S);
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.085 * S, 0.042 * S, 0.012 * S],
                [sgn * 0.145 * S, 0.125 * S, 0.036 * S],
                [sgn * 0.118 * S, 0.215 * S, 0.058 * S]
            ], [0.038 * S, 0.030 * S, 0.018 * S, 0.005 * S], 14, 10);
            const horn = markNamedPart(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn));
            horn.position.set(hBase[0], L.headH * 0.46 + hBase[1], hBase[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.042 * S, 0.045 * S, 0.026 * S, 10);
            const collar = makeMesh(`helm_horn_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(hBase[0] + sgn * 0.008 * S, L.headH * 0.46 + hBase[1] + 0.004 * S, hBase[2]);
            collar.rotation.z = -sgn * 1.12;
            trunk.headPivot.add(collar);
            collarGeo.dispose();
        }
    } else if (headgearStyle === 'spangenhelm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.08, sideExpand: 1.08, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 20, crownRidge: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('viking_spangenhelm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crownTop = evalVinylHeadPoint(L.headH, 0, 90, 0.024 * S);
        const finialGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.022 * S, 0.022 * S], [0.012 * S, 0.056 * S], [0, 0.074 * S]], 12);
        const finial = makeMesh('spangen_finial', finialGeo, matBrass);
        finial.position.set(0, L.headH * 0.46 + crownTop[1] - 0.008 * S, crownTop[2]);
        trunk.headPivot.add(finial);
        finialGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 18, 0.030 * S);
        const browPlateGeo = makeRoundedBox(0.18 * S, 0.034 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const browPlate = makeMesh('spangen_brow_band', browPlateGeo, matBrass);
        browPlate.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();

        const browGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const browGem = makeMesh('spangen_brow_rune', browGemGeo, matRune, false);
        browGem.position.set(0, L.headH * 0.46 + browPt[1], browPt[2] + 0.008 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const bareHair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        bareHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bareHair.group);

        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = -180 + (i / 16) * 360;
            const p = evalVinylHeadPoint(L.headH, ang, 24, 0.010 * S);
            circletPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.014 * S, 24, 8, { profile: 'strap', closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('viking_brow_circlet', circletGeo, matLeather)));
        circletGeo.dispose();

        const gemPt = evalVinylHeadPoint(L.headH, 0, 24, 0.018 * S);
        const circletGemGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const circletGem = makeMesh('circlet_rune_gem', circletGemGeo, matRune, false);
        circletGem.position.set(0, L.headH * 0.46 + gemPt[1], gemPt[2]);
        trunk.headPivot.add(circletGem);
        circletGemGeo.dispose();
    }

    // Arms, Bracers, Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.64,
            clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, vambraceGeo, matBrass));
        vambraceGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.138 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.45 / Math.max(0.05, 0.138 * S), { oval: 0.74 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const bossGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.016 * S, 10);
            const boss = makeMesh(`pauldron_boss_${side}`, bossGeo, matBrass, false);
            boss.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
            boss.rotation.z = -sgn * 0.44;
            pPivot.add(boss);
            bossGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                    pW * 0.88, 0.112 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.35 / Math.max(0.05, 0.112 * S), { oval: 0.78 }
                ), 0.12);
                const tierMesh = makeMesh(`pauldron_upper_${side}`, tierGeo, matBrass);
                tierMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.34);
                tierMesh.position.set(sgn * (pW * 0.24), 0.050 * S, 0);
                pPivot.add(tierMesh);
                tierGeo.dispose();

                const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.011 * S, 0.028 * S], [0, 0.056 * S]], 10);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.36), 0.068 * S, 0);
                spike.rotation.z = -sgn * 0.48;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    // Legs, Fur Boot Cuffs & Stylized Viking Boots
    const legSwingLimit = pauldronsTier >= 3 ? 28 : 34;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-legSwingLimit, legSwingLimit], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const furCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.42,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, furCuffGeo, matFur));
        furCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Humanoid Sockets + Role-Specific Hip Sheath Socket
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.088 * S, 0.04 * S, 0.01 * S], [0, Math.PI * 0.5, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_viking_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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