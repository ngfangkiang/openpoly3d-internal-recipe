// Asset: kenku_crow_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Kenku Crow Rogue with articulated crow beak, asymmetric bandolier, guild satchel, tail fan, and modular assassin hood.

export const meta = {
    id: 'kenku_crow_rogue',
    name: 'Kenku Crow Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'rogue', 'kenku', 'crow', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crow', options: ['obsidian_crow', 'raven_shadow', 'magpie_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'plumed_crest', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Rogue', values: { colorway: 'obsidian_crow', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rooftop Cutpurse', values: { colorway: 'obsidian_crow', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guild Shadowmaster', values: { colorway: 'raven_shadow', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Stalker', values: { colorway: 'raven_shadow', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'plumed_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Magpie Trickster', values: { colorway: 'magpie_guild', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'plumed_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_shadow_dagger', 'kenku_thieves_pack', 'guild_smoke_bomb', 'rooftop_gargoyle_perch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLoftSurface, makeFeatherGeo,
        makeHoodShell, makeTorsoConformedStrap, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crow', 'raven_shadow', 'magpie_guild'], 'obsidian_crow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'plumed_crest', 'none'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_crow: {
            plumage: '#282D3A', plumageAccent: '#3B445C', tunic: '#3B4854',
            leather: '#5A3A22', beak: '#464C58', metal: '#D4A24C',
            scarf: '#A83242', gem: '#FF9E2C'
        },
        raven_shadow: {
            plumage: '#232734', plumageAccent: '#463C66', tunic: '#2D2A3F',
            leather: '#3E2E26', beak: '#3E424D', metal: '#B8C4D0',
            scarf: '#5A3A78', gem: '#00E5FF'
        },
        magpie_guild: {
            plumage: '#2A303B', plumageAccent: '#E6E4DC', tunic: '#2F5E4E',
            leather: '#6E4726', beak: '#4A505B', metal: '#E2B454',
            scarf: '#C93B4B', gem: '#3FB950'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_crow;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        beakLen: 0.145 * S,
        pauldronsTier
    });

    const matPlumage = makeMat('mat_kenku_plumage', 'organic_skin', { color: pal.plumage, roughness: 0.46, metalness: 0.06, aoBottom: 0.72 });
    const matPlumageAccent = makeMat('mat_kenku_plumage_accent', 'primary_surface', { color: pal.plumageAccent, roughness: 0.42, metalness: 0.08, aoBottom: 0.74 });
    const matTunic = makeMat('mat_kenku_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_kenku_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_kenku_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBeak = makeMat('mat_kenku_beak', 'secondary_trim', { color: pal.beak, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_kenku_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matGem = makeMat('mat_kenku_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGuildEmblem = makeCanvasDecal('mat_kenku_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.22);
        ctx.lineTo(cx, cy + h * 0.12);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.08, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.22, cy - h * 0.02);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.05, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crow;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_kenku_plumage) matByName.mat_kenku_plumage.color.set(p.plumage);
        if (matByName.mat_kenku_plumage_accent) matByName.mat_kenku_plumage_accent.color.set(p.plumageAccent);
        if (matByName.mat_kenku_tunic) matByName.mat_kenku_tunic.color.set(p.tunic);
        if (matByName.mat_kenku_scarf) matByName.mat_kenku_scarf.color.set(p.scarf);
        if (matByName.mat_kenku_leather) matByName.mat_kenku_leather.color.set(p.leather);
        if (matByName.mat_kenku_beak) matByName.mat_kenku_beak.color.set(p.beak);
        if (matByName.mat_kenku_metal) matByName.mat_kenku_metal.color.set(p.metal);
        if (matByName.mat_kenku_gem) {
            matByName.mat_kenku_gem.color.set(g);
            setDayEmissive(matByName.mat_kenku_gem, g, 0.25);
            setNightEmissive(matByName.mat_kenku_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPlumage));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_harness', chestPlateGeo, matLeather));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.58, 0.012 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const yVial = L.torsoH * (0.66 - i * 0.16);
        const azVial = 0.28 - i * 0.44;
        const vPos = torsoSpec.evalOuterSurfaceAt(yVial, azVial, 0.024 * S);
        const vialBody = makeMesh(`bandolier_vial_${i + 1}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.052 * S, 8), matGem, false);
        vialBody.position.set(vPos[0], vPos[1], vPos[2]);
        vialBody.rotation.set(0.12, -azVial, -0.58);
        trunk.torsoPivot.add(vialBody);
        const vialCap = makeMesh(`bandolier_vial_cap_${i + 1}`, new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.016 * S, 8), matMetal);
        vialCap.position.set(vPos[0] + 0.014 * S, vPos[1] + 0.022 * S, vPos[2] + 0.003 * S);
        vialCap.rotation.set(0.12, -azVial, -0.58);
        trunk.torsoPivot.add(vialCap);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.078 * S, 0.018 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('belt_pouch_mesh', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, 0.18, -0.12);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.028 * S, pouchPos[1] + 0.012 * S, pouchPos[2] + 0.004 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(0.13 * S, Math.PI, 0.026 * S);
    const satchelGeo = makeRoundedBox(0.185 * S, 0.135 * S, 0.088 * S, 0.022 * S, 2, 2.3);
    const backSatchel = markNamedPart(makeMesh('back_rogue_satchel', satchelGeo, matLeather));
    backSatchel.position.set(backPos[0], backPos[1], backPos[2] - 0.022 * S);
    trunk.torsoPivot.add(backSatchel);
    satchelGeo.dispose();

    const satchelFlapGeo = makeRoundedBox(0.172 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const satchelFlap = makeMesh('back_satchel_flap', satchelFlapGeo, matTunic);
    satchelFlap.position.set(backPos[0], backPos[1] + 0.028 * S, backPos[2] - 0.062 * S);
    trunk.torsoPivot.add(satchelFlap);
    satchelFlapGeo.dispose();

    mountSurfaceDecal('back_satchel_emblem', backSatchel, matGuildEmblem, [0.072 * S, 0.072 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.022 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    for (const sgn of [-1, 1]) {
        const sBuckleGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const sBuckle = makeMesh(`back_satchel_buckle_${sgn > 0 ? 'l' : 'r'}`, sBuckleGeo, matMetal);
        sBuckle.position.set(sgn * 0.056 * S, backPos[1] - 0.008 * S, backPos[2] - 0.068 * S);
        trunk.torsoPivot.add(sBuckle);
        sBuckleGeo.dispose();
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(hipSlice.rz + 0.012 * S)], {
        role: 'tail_fan', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 28], y: [-24, 24] }
    });
    for (let i = -2; i <= 2; i++) {
        const fLen = (0.21 - Math.abs(i) * 0.018) * S;
        const fGeo = makeFeatherGeo(fLen, 0.044 * S, 0.012 * S, {
            droop: 0.022 * S, side: i >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`crow_tail_feather_${i + 3}`, fGeo, Math.abs(i) === 1 ? matPlumageAccent : matPlumage);
        fMesh.position.set(i * 0.014 * S, -0.005 * S, 0.018 * S);
        fMesh.rotation.set(0.32, Math.PI + i * 0.22, i * 0.08);
        tailPivot.add(fMesh);
        fGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matPlumage);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const ruffGeo = makeFeatherGeo(0.095 * S, 0.036 * S, 0.012 * S, { droop: 0.018 * S, side: i % 2 === 0 ? 'l' : 'r' });
        const ruffMesh = makeMesh(`neck_ruff_feather_${i + 1}`, ruffGeo, i % 2 === 0 ? matPlumageAccent : matPlumage);
        ruffMesh.position.set(Math.sin(ang) * 0.056 * S, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), Math.cos(ang) * 0.056 * S);
        ruffMesh.rotation.set(0.95, ang, 0);
        trunk.upperTorsoHost.add(ruffMesh);
        ruffGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matPlumage));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.plumage, skinMat: matPlumage
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 26, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matPlumage }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'none'
    });

    const beakBaseY = L.headH * 0.42;
    const beakBaseZ = L.headRz * 0.62;
    const upperBeakPath = [
        [0, beakBaseY + 0.008 * S, beakBaseZ],
        [0, beakBaseY + 0.012 * S, L.headRz + 0.032 * S],
        [0, beakBaseY + 0.002 * S, L.headRz + 0.088 * S],
        [0, beakBaseY - 0.022 * S, L.headRz + L.beakLen]
    ];
    const upperBeakGeo = bakeConvexEdgeHighlight(makeLoftSurface(upperBeakPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.052 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.042 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.026 * S, scaleY: 0.028 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.007 * S, scaleY: 0.009 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }), 0.14);
    trunk.headPivot.add(markNamedPart(makeMesh('crow_beak_upper', upperBeakGeo, matBeak)));
    upperBeakGeo.dispose();

    const jawPivot = mountPivotAtLocal('jaw_pivot', trunk.headPivot, [0, beakBaseY - 0.024 * S, beakBaseZ + 0.014 * S], {
        role: 'jaw_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    });
    const lowerBeakPath = [
        [0, 0, -0.015 * S],
        [0, -0.005 * S, 0.048 * S],
        [0, -0.008 * S, 0.112 * S],
        [0, -0.004 * S, 0.155 * S]
    ];
    const lowerBeakGeo = makeLoftSurface(lowerBeakPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.024 * S },
        { t: 0.45, profile: 'circle', scaleX: 0.030 * S, scaleY: 0.018 * S },
        { t: 0.80, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.012 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.006 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    jawPivot.add(markNamedPart(makeMesh('crow_beak_lower', lowerBeakGeo, matBeak)));
    lowerBeakGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pt = evalVinylHeadPoint(L.headH, sgn * 66, -14, -0.008 * S);
        const tuftGeo = makeFeatherGeo(0.088 * S, 0.032 * S, 0.012 * S, { droop: 0.012 * S, side: sgn > 0 ? 'l' : 'r' });
        const tuft = makeMesh(`cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, tuftGeo, matPlumageAccent);
        tuft.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        tuft.rotation.set(0.22, Math.PI - sgn * 0.45, sgn * 0.18);
        trunk.headPivot.add(tuft);
        tuftGeo.dispose();
    }

    if (headgearStyle === 'assassin_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, browPeak: 0.028 * S,
            browOverhang: 0.034 * S, tailLength: 0.17 * S, tailDroop: 0.08 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinPt = evalVinylHeadPoint(L.headH, 38, 46, 0.038 * S);
        const hoodPinGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const hoodPin = makeMesh('hood_brass_pin', hoodPinGeo, matMetal);
        hoodPin.position.set(hoodPinPt[0], hoodPinPt[1] + L.headH * 0.46, hoodPinPt[2]);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else if (headgearStyle === 'plumed_crest') {
        const crestAngles = [64, 80, 96, 118, 142];
        for (let i = 0; i < crestAngles.length; i++) {
            const el = crestAngles[i] <= 90 ? crestAngles[i] : 180 - crestAngles[i];
            const az = crestAngles[i] <= 90 ? 0 : 180;
            const pt = evalVinylHeadPoint(L.headH, az, el, -0.012 * S);
            const cGeo = makeFeatherGeo((0.125 - i * 0.008) * S, 0.036 * S, 0.014 * S, { droop: 0.024 * S, side: 'l' });
            const cMesh = makeMesh(`crow_crest_plume_${i + 1}`, cGeo, i % 2 === 0 ? matPlumageAccent : matPlumage);
            cMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            cMesh.rotation.set(-0.42 + i * 0.18, Math.PI, 0);
            trunk.headPivot.add(cMesh);
            cGeo.dispose();
        }
        const bandPt = evalVinylHeadPoint(L.headH, 32, 34, 0.018 * S);
        const charmGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.5);
        const charm = makeMesh('crest_guild_charm', charmGeo, matGem, false);
        charm.position.set(bandPt[0], bandPt[1] + L.headH * 0.46, bandPt[2]);
        trunk.headPivot.add(charm);
        charmGeo.dispose();
    } else {
        for (let i = -1; i <= 1; i++) {
            const pt = evalVinylHeadPoint(L.headH, 180 + i * 24, 34, -0.010 * S);
            const napeGeo = makeFeatherGeo(0.085 * S, 0.030 * S, 0.012 * S, { droop: 0.016 * S, side: i >= 0 ? 'l' : 'r' });
            const napeMesh = makeMesh(`crow_nape_feather_${i + 2}`, napeGeo, matPlumageAccent);
            napeMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
            napeMesh.rotation.set(0.35, Math.PI + i * 0.25, 0);
            trunk.headPivot.add(napeMesh);
            napeGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        for (let st = 0; st < 2; st++) {
            const stud = makeMesh(`bracer_stud_${side}_${st + 1}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8), matMetal);
            stud.position.set(sgn * 0.048 * S, -L.lowerArmLen * (0.34 + st * 0.28), 0.016 * S);
            stud.rotation.z = Math.PI * 0.5;
            arm.lowerAttachFrame.add(stud);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlumage, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.132 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.132 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.32), 0.034 * S, 0);
            trimMesh.rotation.z = -sgn * 0.36;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let f = 0; f < 2; f++) {
                    const pfGeo = makeFeatherGeo(0.115 * S, 0.036 * S, 0.012 * S, { droop: 0.020 * S, side });
                    const pfMesh = makeMesh(`pauldron_feather_${side}_${f + 1}`, pfGeo, matPlumageAccent);
                    pfMesh.position.set(sgn * (pW * 0.46), 0.014 * S - f * 0.012 * S, -0.022 * S + f * 0.036 * S);
                    pfMesh.rotation.set(0.45, Math.PI - sgn * 0.55, -sgn * 0.35);
                    pPivot.add(pfMesh);
                    pfGeo.dispose();
                }
            }
        }
    }

    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const relaxedLim = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] }
        };
        registerJoint(leg.upperBone, relaxedLim);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLeg = leg;

        const shinWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.54, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matTunic));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBeak, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (rightLeg) {
        const strapGeo = makeConformedLimbCuff(rightLeg, {
            segment: 'upper', yStartFrac: 0.38, yEndFrac: 0.60, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        rightLeg.upperAttachFrame.add(makeMesh('thigh_holster_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const sheathGeo = makeRoundedBox(0.028 * S, 0.13 * S, 0.034 * S, 0.008 * S, 2, 2.4);
        const sheath = makeMesh('thigh_dagger_sheath', sheathGeo, matMetal);
        sheath.position.set(-0.068 * S, -L.upperLegLen * 0.52, 0.012 * S);
        sheath.rotation.set(0.14, 0, -0.10);
        rightLeg.upperAttachFrame.add(sheath);
        sheathGeo.dispose();

        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.072 * S, -L.upperLegLen * 0.44, 0.014 * S], [0.14, 0, -0.10], {
            accepts: ['weapon_melee']
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tasselMat: matMetal, tailLen: 0.34 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.54)], [0, Math.PI, -0.28], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1] + 0.06 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_kenku_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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