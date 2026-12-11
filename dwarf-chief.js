// Asset: dwarf_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Chief — Stocky Vinyl-Chibi Clan Leader with Articulated Beard Braids, Runic Plate & Headgear
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'dwarf_chief',
    name: 'Dwarf Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'chief', 'veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_clan', options: ['iron_clan', 'royal_gold', 'runic_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'clan_crown', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Clan Chief', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forge Brawler', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High King', values: { colorway: 'royal_gold', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'clan_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runic Forge Chief', values: { colorway: 'runic_frost', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mountain Thane', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'clan_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_runic_greataxe', 'iron_clan_round_shield', 'forge_hearth_anvil', 'mountain_hall_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_clan', 'royal_gold', 'runic_frost'], 'iron_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'clan_crown', 'bare_braids'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_clan: { tunic: '#8E2D3A', leather: '#5A3A22', steel: '#7A8594', brass: '#D4A24C', fur: '#D8CFC0', skin: '#F0BEA0', beard: '#A84B24', horn: '#E6DAC2', rune: '#FF9E2C' },
        royal_gold: { tunic: '#264E8A', leather: '#4B301D', steel: '#B4C0CE', brass: '#E8BC52', fur: '#EEE6D8', skin: '#F2C4A6', beard: '#C8B9A6', horn: '#EFE5D0', rune: '#FF3B6B' },
        runic_frost: { tunic: '#2A4B5E', leather: '#2C3440', steel: '#627386', brass: '#B6C9DC', fur: '#CAD6E2', skin: '#E9BC9E', beard: '#46332A', horn: '#DCE6EE', rune: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_clan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.56 * S,
        torsoLocalY: 0.075 * S,
        chestLocalY: 0.17 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.355 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.255 * S,
        lowerLegLen: 0.255 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_dwarf_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, aoBottom: 0.76 });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_dwarf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matBeard = makeMat('mat_dwarf_beard', 'primary_surface', { color: pal.beard, roughness: 0.50, metalness: 0.03, aoBottom: 0.72 });
    const matHorn = makeMat('mat_dwarf_horn', 'secondary_trim', { color: pal.horn, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBuckleDecal = makeCanvasDecal('mat_dwarf_buckle_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineJoin = 'miter';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.34, cy);
        ctx.lineTo(cx, cy + rOuter * 0.56);
        ctx.lineTo(cx - rOuter * 0.34, cy);
        ctx.closePath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx, cy + rOuter * 0.56);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.38, dayEmissive: runeHex, dayEmissiveIntensity: 0.15, nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_clan;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_steel) matByName.mat_dwarf_steel.color.set(p.steel);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_fur) matByName.mat_dwarf_fur.color.set(p.fur);
        if (matByName.mat_dwarf_beard) matByName.mat_dwarf_beard.color.set(p.beard);
        if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(r);
            setDayEmissive(matByName.mat_dwarf_rune, r, 0.28);
            setNightEmissive(matByName.mat_dwarf_rune, r, 1.45);
        }
        if (matByName.mat_dwarf_buckle_decal) {
            setDayEmissive(matByName.mat_dwarf_buckle_decal, r, 0.15);
            setNightEmissive(matByName.mat_dwarf_buckle_decal, r, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.90, hipFlare: 1.05
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('dwarf_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dwarf_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('dwarf_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dwarf_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.026 * S, 0.012 * S, 2, 2.5), 0.14);
    const buckleMesh = markNamedPart(makeMesh('dwarf_belt_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('decal_belt_rune', buckleMesh, matBuckleDecal, [0.068 * S, 0.068 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    for (const angDeg of [-62, -32, 32, 62, 145, -145]) {
        const angRad = (angDeg * Math.PI) / 180;
        const studP = torsoSpec.evalOuterSurfaceAt(0.102 * S, angRad, 0.004 * S);
        const stud = makeMesh(`belt_stud_${angDeg}`, new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 8), matBrass, false);
        stud.position.set(studP[0], studP[1], studP[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -angRad);
        trunk.torsoPivot.add(stud);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dwarf_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.52, 0.016 * S);
    const pouchBody = makeMesh('hip_pouch_r', makeRoundedBox(0.065 * S, 0.095 * S, 0.082 * S, 0.016 * S, 2, 2.3), matLeather);
    pouchBody.position.set(pouchAnchor[0] - 0.012 * S, pouchAnchor[1] - 0.03 * S, pouchAnchor[2] + 0.01 * S);
    trunk.torsoPivot.add(pouchBody);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchBody.position.x - 0.034 * S, pouchBody.position.y + 0.006 * S, pouchBody.position.z);
    trunk.torsoPivot.add(pouchClasp);

    const sheathAnchor = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.55, 0.010 * S);
    const sheathLoopPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        sheathLoopPts.push([sheathAnchor[0] + 0.022 * S, sheathAnchor[1] - 0.022 * S + Math.cos(a) * 0.026 * S, sheathAnchor[2] + Math.sin(a) * 0.026 * S]);
    }
    const sheathLoopGeo = makeTaperedTube(sheathLoopPts, 0.008 * S, 14, 8, { closed: true });
    trunk.torsoPivot.add(makeMesh('hip_sheath_ring_l', sheathLoopGeo, matBrass, false));
    sheathLoopGeo.dispose();

    const collarPts = [];
    const rCollarX = 0.145 * S * buildWidth;
    const rCollarZ = 0.125 * S;
    const collarY = trunk.toUpperTorsoY(L.torsoH * 0.93);
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollarX, collarY + Math.cos(a) * -0.014 * S, Math.cos(a) * rCollarZ]);
    }
    const furCollarGeo = makeTaperedTube(collarPts, 0.044 * S, 24, 10, { closed: true, aspect: 0.85, normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('fur_mantle_collar', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('dwarf_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const bIn = evalVinylHeadPoint(L.headH, sgn * 9, 8, 0.010 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.014 * S);
        const bOut = evalVinylHeadPoint(L.headH, sgn * 36, 10, 0.008 * S);
        const browGeo = makeTaperedTube([
            [bIn[0], bIn[1] + L.headH * 0.46, bIn[2]],
            [bMid[0], bMid[1] + L.headH * 0.46, bMid[2]],
            [bOut[0], bOut[1] + L.headH * 0.46, bOut[2]]
        ], [0.016 * S, 0.018 * S, 0.010 * S], 10, 8, { profile: 'd_trim', aspect: 1.25 });
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBeard, false));
        browGeo.dispose();
    }

    const scarTop = evalVinylHeadPoint(L.headH, -24, 18, 0.004 * S);
    const scarBot = evalVinylHeadPoint(L.headH, -20, -14, 0.004 * S);
    const scarGeo = makeTaperedTube([
        [scarTop[0], scarTop[1] + L.headH * 0.46, scarTop[2]],
        [scarBot[0], scarBot[1] + L.headH * 0.46, scarBot[2]]
    ], [0.003 * S, 0.0045 * S, 0.0025 * S], 8, 6);
    trunk.headPivot.add(makeMesh('veteran_brow_scar', scarGeo, matTunic, false));
    scarGeo.dispose();

    const beardCoreGeo = makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 3.0, scaleX: 1.18, scaleY: 1.15, scaleZ: 0.88, seed: 17 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardCoreGeo, matBeard));
    beardMain.position.set(0, L.headH * 0.14, L.headRz * 0.56);
    trunk.headPivot.add(beardMain);
    beardCoreGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.014 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 26, -24, 0.022 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 46, -34, 0.018 * S);
        const stacheGeo = makeTaperedTube([
            [m0[0], m0[1] + L.headH * 0.46, m0[2]],
            [m1[0], m1[1] + L.headH * 0.46, m1[2]],
            [m2[0], m2[1] + L.headH * 0.46, m2[2]]
        ], [0.022 * S, 0.028 * S, 0.011 * S], 12, 8);
        const stacheMesh = makeMesh(`dwarf_mustache_${tag}`, stacheGeo, matBeard);
        trunk.headPivot.add(stacheMesh);
        stacheGeo.dispose();
        extraBeardMeshes.push({ mesh: stacheMesh, partRole: 'beard' });

        const braidPts = [
            [sgn * 0.065 * S, L.headH * 0.12, L.headRz * 0.72],
            [sgn * 0.078 * S, -0.05 * S, L.headRz * 0.82],
            [sgn * 0.068 * S, -0.17 * S, L.headRz * 0.78],
            [sgn * 0.056 * S, -0.27 * S, L.headRz * 0.72]
        ];
        const braidRig = makeSkinnedTube(`dwarf_beard_braid_${tag}`, braidPts, [0.036 * S, 0.032 * S, 0.026 * S, 0.014 * S], matBeard, {
            boneCount: 2, bonePrefix: `braid_${tag}`, parent: trunk.headPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
        });
        for (let b = 0; b < braidRig.bones.length; b++) {
            registerJoint(braidRig.bones[b], {
                role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-22, 26], z: [-18, 18] }
            });
        }
        const ringGeo = new THREE.CylinderGeometry(0.031 * S, 0.031 * S, 0.026 * S, 10);
        const ringMesh = makeMesh(`braid_clasp_${tag}`, ringGeo, matBrass, false);
        ringMesh.position.set(0, -0.02 * S, 0);
        braidRig.bones[1].add(ringMesh);
        ringGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: extraBeardMeshes
    });

    if (headgearStyle === 'horned_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.12, sideExpand: 1.11, backExpand: 1.12, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -36, crownRidge: 0.020 * S,
            browPeak: 0.016 * S, browOverhang: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dwarf_horned_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 30, 0.038 * S);
        const browFrame = makeMesh('helm_brow_frame', makeRoundedBox(0.056 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.5), matBrass, false);
        browFrame.position.set(browGemPos[0], browGemPos[1] + L.headH * 0.46, browGemPos[2]);
        trunk.headPivot.add(browFrame);
        const browGem = makeMesh('helm_brow_rune', makeFaceted(makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 1, 2.2)), matRune, false);
        browGem.position.set(browGemPos[0], browGemPos[1] + L.headH * 0.46, browGemPos[2] + 0.012 * S);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 82, 26, 0.020 * S);
            const yOff = L.headH * 0.46;
            const hornSock = makeMesh(`helm_horn_socket_${tag}`, new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.038 * S, 10), matBrass);
            hornSock.position.set(hBase[0], hBase[1] + yOff, hBase[2]);
            hornSock.rotation.z = -sgn * Math.PI * 0.42;
            trunk.headPivot.add(hornSock);

            const isChipped = sgn < 0;
            const hornPts = [
                [hBase[0] - sgn * 0.010 * S, hBase[1] + yOff, hBase[2]],
                [hBase[0] + sgn * 0.085 * S, hBase[1] + yOff + 0.035 * S, hBase[2] + 0.025 * S],
                [hBase[0] + sgn * 0.145 * S, hBase[1] + yOff + 0.115 * S, hBase[2] + 0.065 * S],
                [hBase[0] + sgn * (isChipped ? 0.155 : 0.138) * S, hBase[1] + yOff + (isChipped ? 0.165 : 0.215) * S, hBase[2] + 0.095 * S]
            ];
            const hornRadii = isChipped ? [0.032 * S, 0.026 * S, 0.018 * S, 0.012 * S] : [0.032 * S, 0.026 * S, 0.017 * S, 0.005 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 16, 10);
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn)));
            hornGeo.dispose();

            if (isChipped) {
                const band = makeMesh('horn_repair_band_r', new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.022 * S, 10), matBrass, false);
                band.position.set(hornPts[2][0], hornPts[2][1], hornPts[2][2]);
                band.rotation.set(0.35, 0, -0.45);
                trunk.headPivot.add(band);
            }
        }
    } else if (headgearStyle === 'clan_crown') {
        const hairKing = buildStylizedHairstyle(L.headH, 'knight_parted', matBeard, { hasAhoge: false });
        hairKing.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairKing.group);

        const crownPts = [];
        const rCrownX = L.headRx * 1.06;
        const rCrownZ = L.headRz * 1.06;
        const crownY = L.headH * 0.78;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            crownPts.push([Math.sin(a) * rCrownX, crownY, Math.cos(a) * rCrownZ]);
        }
        const crownBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownPts, 0.026 * S, 24, 8, { closed: true, profile: 'rect', aspect: 1.6, normalHint: [0, 1, 0] }), 0.14);
        trunk.headPivot.add(markNamedPart(makeMesh('dwarf_clan_crown', crownBandGeo, matBrass)));
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = ((i - 2) * 34 * Math.PI) / 180;
            const peakH = (i === 2 ? 0.088 : i === 1 || i === 3 ? 0.068 : 0.052) * S;
            const peakGeo = makeFaceted(makeRoundedBox(0.044 * S, peakH, 0.024 * S, 0.006 * S, 1, 2.2, 0.72));
            const peak = makeMesh(`crown_peak_${i}`, peakGeo, matBrass);
            peak.position.set(Math.sin(ang) * rCrownX, crownY + 0.022 * S + peakH * 0.45, Math.cos(ang) * rCrownZ);
            peak.rotation.y = ang;
            trunk.headPivot.add(peak);
            peakGeo.dispose();
        }
        const crownGem = makeMesh('crown_center_rune', makeFaceted(makeRoundedBox(0.030 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.2)), matRune, false);
        crownGem.position.set(0, crownY + 0.024 * S, rCrownZ + 0.014 * S);
        crownGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(crownGem);
    } else {
        const hairTopknot = buildStylizedHairstyle(L.headH, 'topknot', matBeard, { claspMat: matBrass, hasTail: true });
        hairTopknot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairTopknot.group);

        const bandPts = [];
        const rBandX = L.headRx * 1.04;
        const rBandZ = L.headRz * 1.04;
        const bandY = L.headH * 0.74;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            bandPts.push([Math.sin(a) * rBandX, bandY, Math.cos(a) * rBandZ]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('warrior_headband', bandGeo, matLeather)));
        bandGeo.dispose();

        const browPlate = makeMesh('headband_rune_plate', makeRoundedBox(0.054 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
        browPlate.position.set(0, bandY, rBandZ + 0.006 * S);
        trunk.headPivot.add(browPlate);
        const browGem = makeMesh('headband_rune_gem', makeFaceted(makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.2)), matRune, false);
        browGem.position.set(0, bandY, rBandZ + 0.016 * S);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matSteel)));
        bracerGeo.dispose();

        const cuffTrim = makeMesh(`bracer_trim_${side}`, new THREE.CylinderGeometry(0.068 * S, 0.066 * S, 0.022 * S, 12), matBrass, false);
        cuffTrim.position.set(0, -L.lowerArmLen * 0.24, 0);
        arm.lowerAttachFrame.add(cuffTrim);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        const knucklePlate = makeMesh(`gauntlet_plate_${side}`, makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.4), matBrass, false);
        knucklePlate.position.set(mitten.gripLocalPos[0] + sgn * 0.024 * S, mitten.gripLocalPos[1] + 0.012 * S, mitten.gripLocalPos[2]);
        mitten.host.add(knucklePlate);

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_rim_${side}`, makeRoundedBox(pW * 0.78, 0.020 * S, pH * 0.84, 0.008 * S, 2, 2.4), matBrass, false);
            pRim.rotation.set(0, 0, -sgn * 0.44);
            pRim.position.set(sgn * (pW * 0.42), 0.014 * S, 0);
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const pLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, pH * 0.76, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.68 }), 0.12);
                const pLower = makeMesh(`pauldron_lame_${side}`, pLowerGeo, matBrass);
                pLower.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                pLower.position.set(sgn * (pW * 0.58), -0.028 * S, 0);
                pPivot.add(pLower);
                pLowerGeo.dispose();

                const spike = makeMesh(`pauldron_boss_${side}`, makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.068 * S, 6)), matBrass);
                spike.position.set(sgn * (pW * 0.36), 0.066 * S, 0);
                spike.rotation.z = -sgn * 0.38;
                pPivot.add(spike);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-14, 14], z: [-14, 14] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.044 * S, 0.016 * S, 2, 2.4), 0.14);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matSteel);
        kneeGuard.position.set(0, -0.025 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSteel, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matTunic, {
            scale: S, style: 'full_cape', length: 0.54 * S, topWidth: L.torsoW * 0.92,
            flareZ: -0.095 * S, claspMat: matBrass, shoulderStrap: true
        });
    } else {
        const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.008 * S);
        const backPlate = makeMesh('back_clan_plate', makeRoundedBox(0.16 * S, 0.15 * S, 0.026 * S, 0.010 * S, 2, 2.4), matBrass);
        backPlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
        trunk.upperTorsoHost.add(backPlate);
        const backGem = makeMesh('back_clan_rune', makeFaceted(makeRoundedBox(0.042 * S, 0.042 * S, 0.018 * S, 0.008 * S, 1, 2.2)), matRune, false);
        backGem.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.014 * S);
        backGem.rotation.z = Math.PI * 0.25;
        trunk.upperTorsoHost.add(backGem);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.06 * S, -0.02 * S], [0, 0, 0.15], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-(L.hipSpreadX + 0.095 * S), 0.05 * S, 0.02 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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