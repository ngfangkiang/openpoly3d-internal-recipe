// Asset: dwarf_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran (vinyl_chibi stout druid with braided beard, bark cuirass, antler crown/moss hood & herbalist gear)
export const meta = {
    id: 'dwarf_druid',
    name: 'Dwarf Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'druid', 'veteran', 'fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_grove', options: ['ancient_grove', 'autumn_hearth', 'moonlit_fungal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'moss_hood', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grove Elder', values: { colorway: 'ancient_grove', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Herbalist', values: { colorway: 'ancient_grove', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archdruid Oakheart', values: { colorway: 'autumn_hearth', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Mycelium', values: { colorway: 'moonlit_fungal', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'moss_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wildwood Stalker', values: { colorway: 'autumn_hearth', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'moss_hood', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gnarled_oak_druid_staff', 'runic_moss_stone_shrine', 'forest_spirit_familiar_owl', 'herbalist_alchemy_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_grove', 'autumn_hearth', 'moonlit_fungal'], 'ancient_grove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'moss_hood', 'bare_braids'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ancient_grove: {
            robe: '#3B7A4A', cloak: '#2E5E3A', bark: '#6E4A2E', leather: '#4F331E',
            moss: '#56A846', brass: '#D4A24C', skin: '#F2C0A2', hair: '#8C4327',
            antler: '#D6C4A3', core: '#5CE67A', sole: '#343A42'
        },
        autumn_hearth: {
            robe: '#9E4B2F', cloak: '#6E3224', bark: '#5C3D28', leather: '#472D1C',
            moss: '#C78A32', brass: '#E2B14C', skin: '#F0BC9C', hair: '#A8562C',
            antler: '#E0CFAF', core: '#FF9E2C', sole: '#32363E'
        },
        moonlit_fungal: {
            robe: '#2F4D5E', cloak: '#223545', bark: '#463C4D', leather: '#2E2A38',
            moss: '#3E8A8C', brass: '#A9B8C9', skin: '#E6BAA2', hair: '#575C6B',
            antler: '#C7D3DE', core: '#00E5FF', sole: '#262B33'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ancient_grove;
    const coreHex = resolveHex(accentColor, pal.core);
    const useCloak = headgearStyle !== 'bare_braids';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.205 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.65 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.365 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.30 * S,
        lowerLegLen: 0.30 * S,
        soleH: 0.048 * S,
        beltY: 0.098 * S
    });

    const matSkin = makeMat('mat_druid_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_druid_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matRobe = makeMat('mat_druid_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCloak = makeMat('mat_druid_cloak', 'cloth_accent', { color: pal.cloak, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBark = makeMat('mat_druid_bark', 'wood_natural', { color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matLeather = makeMat('mat_druid_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMoss = makeMat('mat_druid_moss', 'primary_surface', { color: pal.moss, roughness: 0.90, metalness: 0.0 });
    const matHair = makeMat('mat_druid_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matAntler = makeMat('mat_druid_antler', 'stone_mineral', { color: pal.antler, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_druid_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSole = makeMat('mat_druid_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.04 });
    const matGlass = makeMat('mat_druid_glass', 'glass_clear', { color: '#9FDDF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matCore = makeMat('mat_druid_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3C2716';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.042;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.58);
        ctx.lineTo(cx, cy + rOuter * 0.58);
        ctx.moveTo(cx, cy - rOuter * 0.32);
        ctx.lineTo(cx - rOuter * 0.34, cy - rOuter * 0.02);
        ctx.moveTo(cx, cy - rOuter * 0.32);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.02);
        ctx.moveTo(cx, cy + rOuter * 0.06);
        ctx.lineTo(cx - rOuter * 0.28, cy + rOuter * 0.36);
        ctx.moveTo(cx, cy + rOuter * 0.06);
        ctx.lineTo(cx + rOuter * 0.28, cy + rOuter * 0.36);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.58, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_grove;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_druid_robe) matByName.mat_druid_robe.color.set(p.robe);
        if (matByName.mat_druid_cloak) matByName.mat_druid_cloak.color.set(p.cloak);
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_druid_leather) matByName.mat_druid_leather.color.set(p.leather);
        if (matByName.mat_druid_moss) matByName.mat_druid_moss.color.set(p.moss);
        if (matByName.mat_druid_hair) matByName.mat_druid_hair.color.set(p.hair);
        if (matByName.mat_druid_antler) matByName.mat_druid_antler.color.set(p.antler);
        if (matByName.mat_druid_brass) matByName.mat_druid_brass.color.set(p.brass);
        if (matByName.mat_druid_core) {
            matByName.mat_druid_core.color.set(c);
            setDayEmissive(matByName.mat_druid_core, c, 0.25);
            setNightEmissive(matByName.mat_druid_core, c, 1.45);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, c, 0.15);
            setNightEmissive(matByName.mat_druid_rune_decal, c, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.06, hipFlare: 0.08
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('druid_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 16, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_robe_tunic', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const barkCuirass = markNamedPart(makeMesh('bark_cuirass', cuirassGeo, matBark));
    barkCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(barkCuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, L.beltY - 0.046 * S, L.beltY + 0.046 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(L.beltY, 0, 0.003 * S);
    const buckleFrameGeo = makeLatheProfile([
        [0, -0.012 * S], [0.048 * S, -0.012 * S], [0.052 * S, 0], [0.046 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.rotation.x = Math.PI * 0.5;
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const runeDiscGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.018 * S, 0.008 * S, 2, 2.8);
    const runeDisc = makeMesh('belt_rune_disc', runeDiscGeo, matBark);
    runeDisc.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(runeDisc);
    runeDiscGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', runeDisc, runeDecalMat, [0.062 * S, 0.062 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const hipLeftPos = torsoSpec.evalOuterSurfaceAt(L.beltY - 0.01 * S, Math.PI * 0.44, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.078 * S, 0.095 * S, 0.062 * S, 0.018 * S, 2, 2.35, 0.92);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(hipLeftPos[0], hipLeftPos[1] - 0.022 * S, hipLeftPos[2]);
    hipPouch.rotation.set(0.05, Math.PI * 0.44, -0.10);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.082 * S, 0.042 * S, 0.066 * S, 0.012 * S, 2, 2.4);
    const hipFlap = makeMesh('hip_pouch_flap_l', flapGeo, matBark);
    hipFlap.position.set(hipLeftPos[0] + 0.004 * S, hipLeftPos[1] + 0.018 * S, hipLeftPos[2]);
    hipFlap.rotation.set(0.05, Math.PI * 0.44, -0.12);
    trunk.torsoPivot.add(hipFlap);
    flapGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.beltY - 0.005 * S, Math.PI * 0.28, 0.022 * S);
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.024 * S, 0.032 * S], [0.012 * S, 0.052 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const hipVialGlass = makeMesh('hip_vial_glass_l', vialGlassGeo, matGlass, false);
    hipVialGlass.position.set(vialPos[0], vialPos[1] - 0.036 * S, vialPos[2]);
    hipVialGlass.rotation.z = -0.14;
    trunk.torsoPivot.add(hipVialGlass);
    vialGlassGeo.dispose();

    const vialLiqGeo = makeLatheProfile([
        [0, 0.006 * S], [0.018 * S, 0.008 * S], [0.019 * S, 0.030 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const hipVialLiq = makeMesh('hip_vial_liquid_l', vialLiqGeo, matCore, false);
    hipVialLiq.position.copy(hipVialGlass.position);
    hipVialLiq.rotation.copy(hipVialGlass.rotation);
    trunk.torsoPivot.add(hipVialLiq);
    vialLiqGeo.dispose();

    const hipRightPos = torsoSpec.evalOuterSurfaceAt(L.beltY - 0.01 * S, -Math.PI * 0.42, 0.024 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.058 * S], [0.026 * S, -0.058 * S], [0.028 * S, 0], [0.026 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const hipScroll = makeMesh('hip_scroll_tube_r', scrollGeo, matBark);
    hipScroll.position.set(hipRightPos[0], hipRightPos[1] - 0.015 * S, hipRightPos[2]);
    hipScroll.rotation.set(0.32, 0, 0.24);
    trunk.torsoPivot.add(hipScroll);
    scrollGeo.dispose();

    for (const [idx, endY] of [-0.056 * S, 0.056 * S].entries()) {
        const capGeo = makeLatheProfile([
            [0, -0.012 * S], [0.030 * S, -0.012 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const cap = makeMesh(`hip_scroll_cap_${idx}`, capGeo, matBrass);
        cap.position.set(0, endY, 0);
        hipScroll.add(cap);
        capGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.beltY + 0.02 * S, -Math.PI * 0.36, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('druid_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.25;
        const yClasp = L.beltY + 0.03 * S + (L.torsoH * 0.84 - L.beltY) * t;
        const angClasp = (-0.32 + 0.62 * t) * Math.PI;
        const cPos = torsoSpec.evalOuterSurfaceAt(yClasp, angClasp, 0.014 * S);
        const cGeo = makeRoundedBox(0.026 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.5);
        const clasp = makeMesh(`bandolier_clasp_${i}`, cGeo, i === 1 ? matCore : matBrass);
        clasp.position.set(cPos[0], cPos[1], cPos[2]);
        clasp.rotation.y = angClasp;
        trunk.torsoPivot.add(clasp);
        cGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rCol = 0.112 * S;
        collarPts.push([Math.sin(a) * rCol * 1.12, trunk.toUpperTorsoY(L.torsoH - 0.012 * S) + Math.cos(a) * 0.010 * S, Math.cos(a) * rCol * 0.96]);
    }
    const mossCollarGeo = makeTaperedTube(collarPts, 0.028 * S, 24, 8, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(makeMesh('neck_moss_collar', mossCollarGeo, matMoss));
    mossCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('druid_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round',
            highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blush = makeMesh(`cheek_blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();

        const browGeo = makeRoundedBox(0.072 * S, 0.024 * S, 0.026 * S, 0.009 * S, 2, 2.3);
        const brow = makeMesh(`druid_brow_${sideTag}`, browGeo, matHair);
        const bPt = evalVinylHeadPoint(L.headH, sgn * 21, 11, 0.008 * S);
        brow.position.set(bPt[0], bPt[1] + L.headH * 0.46, bPt[2]);
        brow.rotation.set(0.08, sgn * 0.28, -sgn * 0.14);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    const beardGeo = makeRoundedBox(0.255 * S, 0.215 * S, 0.135 * S, 0.052 * S, 2, 2.25, 0.78);
    const beardMain = markNamedPart(makeMesh('druid_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.12, L.headRz * 0.62);
    beardMain.rotation.x = 0.16;
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const mPts = [
            [sgn * 0.012 * S, L.headH * 0.29, L.headRz * 0.94],
            [sgn * 0.068 * S, L.headH * 0.28, L.headRz * 0.88],
            [sgn * 0.122 * S, L.headH * 0.23, L.headRz * 0.70],
            [sgn * 0.138 * S, L.headH * 0.17, L.headRz * 0.56]
        ];
        const mGeo = makeTaperedTube(mPts, [0.024 * S, 0.032 * S, 0.024 * S, 0.012 * S], 12, 8);
        const mustache = makeMesh(`druid_mustache_${sideTag}`, mGeo, matHair);
        trunk.headPivot.add(mustache);
        mGeo.dispose();
        extraBeardMeshes.push({ mesh: mustache, partRole: 'beard' });
    }

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, L.headH * 0.05, L.headRz * 0.78], {
        role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 35], z: [-22, 22] }
    });
    const braidPts = [
        [0, 0.02 * S, 0],
        [0, -0.075 * S, 0.022 * S],
        [0.012 * S, -0.155 * S, 0.032 * S],
        [0.022 * S, -0.225 * S, 0.026 * S]
    ];
    const braidRig = makeSkinnedTube('druid_beard_braid', braidPts, [0.050 * S, 0.044 * S, 0.034 * S, 0.016 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, pinRoot: true, tubularSeg: 14, radialSeg: 8
    });
    for (let i = 0; i < braidRig.bones.length; i++) {
        registerJoint(braidRig.bones[i], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 28], z: [-20, 20] }
        });
    }
    const beadGeo = makeLatheProfile([
        [0, -0.016 * S], [0.040 * S, -0.016 * S], [0.045 * S, 0], [0.040 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const braidBead = makeMesh('beard_braid_clasp', beadGeo, matBrass);
    braidBead.position.set(0, -0.02 * S, 0);
    braidRig.tipBone.add(braidBead);
    beadGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle || 'stoic_line',
        extraFeatureMeshes: extraBeardMeshes
    });

    if (headgearStyle === 'antler_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circPts = [];
        for (let i = 0; i <= 20; i++) {
            const az = (i / 20) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.016 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.018 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_circlet', circGeo, matBark)));
        circGeo.dispose();

        const gemPt = evalVinylHeadPoint(L.headH, 0, 28, 0.026 * S);
        const crownGemGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.022 * S, 0.009 * S, 2, 2.4);
        const crownGem = makeMesh('druid_circlet_gem', crownGemGeo, matCore, false);
        crownGem.position.set(gemPt[0], gemPt[1] + L.headH * 0.46, gemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 40, 44, -0.008 * S);
            const rY = rootPt[1] + L.headH * 0.46;
            const beamPts = [
                [rootPt[0], rY, rootPt[2]],
                [rootPt[0] + sgn * 0.065 * S, rY + 0.075 * S, rootPt[2] - 0.010 * S],
                [rootPt[0] + sgn * 0.135 * S, rY + 0.165 * S, rootPt[2] - 0.022 * S],
                [rootPt[0] + sgn * 0.108 * S, rY + 0.245 * S, rootPt[2] + 0.018 * S]
            ];
            const beamGeo = makeTaperedTube(beamPts, [0.022 * S, 0.018 * S, 0.013 * S, 0.006 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_${sideTag}`, beamGeo, matAntler)));
            beamGeo.dispose();

            const tine1Pts = [
                beamPts[1],
                [beamPts[1][0] + sgn * 0.022 * S, beamPts[1][1] + 0.048 * S, beamPts[1][2] + 0.045 * S],
                [beamPts[1][0] + sgn * 0.012 * S, beamPts[1][1] + 0.088 * S, beamPts[1][2] + 0.062 * S]
            ];
            const tine1Geo = makeTaperedTube(tine1Pts, [0.013 * S, 0.009 * S, 0.005 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_tine1_${sideTag}`, tine1Geo, matAntler));
            tine1Geo.dispose();

            const tine2Pts = [
                beamPts[2],
                [beamPts[2][0] + sgn * 0.052 * S, beamPts[2][1] + 0.036 * S, beamPts[2][2] - 0.012 * S],
                [beamPts[2][0] + sgn * 0.075 * S, beamPts[2][1] + 0.072 * S, beamPts[2][2] + 0.005 * S]
            ];
            const tine2Geo = makeTaperedTube(tine2Pts, [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
            trunk.headPivot.add(makeMesh(`druid_antler_tine2_${sideTag}`, tine2Geo, matAntler));
            tine2Geo.dispose();

            const mossTuftGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: sgn > 0 ? 11 : 23 });
            const mossTuft = makeMesh(`antler_moss_${sideTag}`, mossTuftGeo, matMoss);
            mossTuft.position.set(rootPt[0] + sgn * 0.012 * S, rY + 0.014 * S, rootPt[2] + 0.006 * S);
            trunk.headPivot.add(mossTuft);
            mossTuftGeo.dispose();
        }
    } else if (headgearStyle === 'moss_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.14, crownExpand: 1.18, wallThick: 0.022 * S,
            faceOpenHalfWDeg: 56, tailLength: 0.22 * S, tailDroop: 0.10 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_moss_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const sprigPt = evalVinylHeadPoint(L.headH, 48, 34, 0.036 * S);
        for (let i = 0; i < 2; i++) {
            const leafGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, scaleX: 0.58, scaleY: 1.35, scaleZ: 0.30, seed: 31 + i });
            const leaf = makeMesh(`hood_leaf_sprig_${i}`, leafGeo, i === 0 ? matMoss : matCore);
            leaf.position.set(sprigPt[0] + i * 0.018 * S, sprigPt[1] + L.headH * 0.46 + i * 0.016 * S, sprigPt[2]);
            leaf.rotation.set(0.25, 0.4, -0.35 - i * 0.32);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const pinPt = evalVinylHeadPoint(L.headH, 165, 68, 0.030 * S);
        const pinGeo = makeTaperedTube([
            [pinPt[0] - 0.09 * S, pinPt[1] + L.headH * 0.46 - 0.01 * S, pinPt[2]],
            [pinPt[0] + 0.10 * S, pinPt[1] + L.headH * 0.46 + 0.02 * S, pinPt[2]]
        ], [0.008 * S, 0.012 * S], 8, 6);
        trunk.headPivot.add(makeMesh('druid_wood_hairpin', pinGeo, matBark));
        pinGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 0.82;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.90,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bark_vambrace_${side}`, cuffGeo, matBark)));
        cuffGeo.dispose();

        const studGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.5);
        const stud = makeMesh(`vambrace_rune_${side}`, studGeo, matBrass);
        stud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.54, 0.012 * S);
        stud.rotation.y = sgn * Math.PI * 0.42;
        arm.lowerAttachFrame.add(stud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.05
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, scaleX: 1.45, scaleY: 0.62, scaleZ: 1.25, seed: sgn > 0 ? 41 : 53 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.28), 0.046 * S, 0.010 * S);
            pMoss.rotation.z = -sgn * 0.35;
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3 && side === 'l') {
                const spurPts = [
                    [pW * 0.36, 0.040 * S, -0.01 * S],
                    [pW * 0.62, 0.095 * S, -0.02 * S],
                    [pW * 0.56, 0.165 * S, 0.01 * S]
                ];
                const spurGeo = makeTaperedTube(spurPts, [0.020 * S, 0.014 * S, 0.006 * S], 10, 7);
                pPivot.add(makeMesh('pauldron_branch_crest_l', spurGeo, matAntler));
                spurGeo.dispose();

                const orbGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8 });
                const orb = makeMesh('pauldron_rune_bud_l', orbGeo, matCore, false);
                orb.position.set(pW * 0.44, 0.058 * S, 0.024 * S);
                pPivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * limScale), Math.round(32 * limScale)], z: [-18, 18] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.40,
            clearance: 0.016 * S, flareTop: 0.016 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_moss_cuff_${side}`, bootCuffGeo, matMoss));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass, trim: matBark
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (useCloak) {
        const capeRes = buildHumanoidCape(torsoSpec, trunk, matCloak, {
            scale: S, style: 'full_cape', length: 0.62 * S, flareZ: -0.10 * S,
            pleatAmp: 0.014 * S, pleatCount: 4, claspMat: matBrass, shoulderStrap: true
        });
        if (capeRes && capeRes.mesh) capeRes.mesh.receiveShadow = false;
    } else {
        const packZ = -(L.torsoD * 0.52 + 0.058 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
        const packGeo = makeRoundedBox(0.24 * S, 0.25 * S, 0.125 * S, 0.032 * S, 2, 2.35, 1.08);
        const packMesh = markNamedPart(makeMesh('herbalist_pack_body', packGeo, matBark));
        packMesh.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packMesh);
        packGeo.dispose();

        const rimGeo = makeRoundedBox(0.26 * S, 0.038 * S, 0.140 * S, 0.014 * S, 2, 2.4);
        const rimMesh = makeMesh('herbalist_pack_rim', rimGeo, matLeather);
        rimMesh.position.set(0, packY + 0.118 * S, packZ);
        trunk.upperTorsoHost.add(rimMesh);
        rimGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const xOff = (i === 0 ? -0.055 : 0.048) * S;
            const stemGeo = new THREE.CylinderGeometry(0.012 * S, 0.016 * S, 0.065 * S, 8);
            const stem = makeMesh(`pack_shroom_stem_${i}`, stemGeo, matAntler);
            stem.position.set(xOff, packY + 0.150 * S, packZ + (i === 0 ? 0.012 : -0.010) * S);
            stem.rotation.z = (i === 0 ? 0.18 : -0.22) + (rand() - 0.5) * 0.06;
            trunk.upperTorsoHost.add(stem);
            stemGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, 0], [0.038 * S, 0.002 * S], [0.034 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.036 * S]
            ], 12);
            const cap = makeMesh(`pack_shroom_cap_${i}`, capGeo, i === 0 ? matCore : matMoss, false);
            cap.position.set(0, 0.026 * S, 0);
            stem.add(cap);
            capGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, L.torsoLocalY + 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_druid', type: 'capsule', parentNode: animGroup, layer: 'character' });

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