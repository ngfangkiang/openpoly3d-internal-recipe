// Asset: oni | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: orc_monster
// Vinyl-Chibi Oni Warrior with articulated jaw/tusks, sculpted horns, shimenawa rope knot & optional Raijin taiko drum halo

export const meta = {
    id: 'oni',
    name: 'Oni Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'oni', 'demon', 'monster', 'feudal_japan', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aka_oni', options: ['aka_oni', 'ao_oni', 'kuro_oni'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hornStyle: { type: 'select', group: 'structure', default: 'twin_curved', options: ['twin_curved', 'single_asymmetric', 'oni_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aka-Oni Warlord', values: { colorway: 'aka_oni', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, hornStyle: 'twin_curved', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Oni Scout', values: { colorway: 'aka_oni', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, hornStyle: 'single_asymmetric', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Kuro-Oni Shogun', values: { colorway: 'kuro_oni', accentColor: '#FF9E2C', buildWidth: 1.34, pauldronsTier: 3, hornStyle: 'oni_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ao-Oni Storm', values: { colorway: 'ao_oni', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, hornStyle: 'twin_curved', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ao-Oni Brawler', values: { colorway: 'ao_oni', accentColor: '#FF3B6B', buildWidth: 1.16, pauldronsTier: 1, hornStyle: 'oni_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oni_iron_kanabo', 'oni_hannya_mask', 'feudal_torii_gate', 'feudal_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aka_oni', 'ao_oni', 'kuro_oni'], 'aka_oni');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hornStyle = pick(options.hornStyle, ['twin_curved', 'single_asymmetric', 'oni_crown'], 'twin_curved');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hornStyle, nightMode, scale: S });

    const PALETTES = {
        aka_oni: { skin: '#C83E37', vest: '#2A2F3A', tiger: '#E09F3E', rope: '#E8DCC4', iron: '#3A414A', brass: '#D4A24C', hair: '#262A34', horn: '#EFE5D1', core: '#FF9E2C', eye: '#FFD54F' },
        ao_oni: { skin: '#3B67A8', vest: '#232C3D', tiger: '#D99B38', rope: '#E5DEC9', iron: '#363E4A', brass: '#D8AD58', hair: '#232834', horn: '#ECE3CE', core: '#00E5FF', eye: '#70F3FF' },
        kuro_oni: { skin: '#454A56', vest: '#6E2228', tiger: '#D48F2E', rope: '#DFD2B8', iron: '#2C313A', brass: '#E2B44F', hair: '#22242B', horn: '#E4D6B8', core: '#FF3B6B', eye: '#FF6B4A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.aka_oni;
    const coreHex = resolveHex(accentColor, pal.core);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        rHornBase: 0.036 * S,
        rBead: 0.022 * S,
        rDrum: 0.082 * S,
        rHalo: 0.255 * S
    });

    const matSkin = makeMat('mat_oni_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matVest = makeMat('mat_oni_vest', 'cloth_accent', { color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTiger = makeMat('mat_oni_tiger', 'secondary_trim', { color: pal.tiger, roughness: 0.74, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matRope = makeMat('mat_oni_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_oni_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_oni_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.3 });
    const matHair = makeMat('mat_oni_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_oni_horn', 'secondary_trim', { color: pal.horn, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone' });
    const matWood = makeMat('mat_oni_wood', 'wood_natural', { color: '#8A4E2A', roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matCore = makeMat('mat_oni_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalTigerMat = makeCanvasDecal('decal_oni_tiger_stripes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2118';
        for (let i = 0; i < 4; i++) {
            const y = h * (0.16 + i * 0.22);
            ctx.beginPath();
            ctx.moveTo(w * 0.08, y);
            ctx.quadraticCurveTo(w * 0.5, y + h * 0.08, w * 0.92, y - h * 0.03);
            ctx.lineTo(w * 0.92, y + h * 0.06);
            ctx.quadraticCurveTo(w * 0.5, y + h * 0.15, w * 0.08, y + h * 0.08);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 256, roughness: 0.78, transparent: true, alphaTest: 0.2 });

    const decalTomoeMat = makeCanvasDecal('decal_oni_tomoe', (ctx, w, h) => {
        ctx.fillStyle = '#F5EAD6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A281C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#261D18';
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
            const cx = w * 0.5 + Math.cos(a) * w * 0.17;
            const cy = h * 0.5 + Math.sin(a) * h * 0.17;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(w * 0.5 + Math.cos(a + 0.55) * w * 0.22, h * 0.5 + Math.sin(a + 0.55) * h * 0.22, w * 0.06, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.65, clipCircle: true, transparent: true, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aka_oni;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_oni_skin) matByName.mat_oni_skin.color.set(p.skin);
        if (matByName.mat_oni_vest) matByName.mat_oni_vest.color.set(p.vest);
        if (matByName.mat_oni_tiger) matByName.mat_oni_tiger.color.set(p.tiger);
        if (matByName.mat_oni_iron) matByName.mat_oni_iron.color.set(p.iron);
        if (matByName.mat_oni_brass) matByName.mat_oni_brass.color.set(p.brass);
        if (matByName.mat_oni_hair) matByName.mat_oni_hair.color.set(p.hair);
        if (matByName.mat_oni_core) {
            matByName.mat_oni_core.color.set(c);
            setDayEmissive(matByName.mat_oni_core, c, 0.25);
            setNightEmissive(matByName.mat_oni_core, c, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.84,
        hipFlare: 1.04
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.35);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_tiger_wrap', pelvisGeo, matTiger));
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTassetGeo = makeRoundedBox(pelvisW * 0.58, 0.16 * S, 0.028 * S, 0.009 * S, 2, 2.3, 0.92);
    const frontTasset = makeMesh('oni_front_tasset', frontTassetGeo, matTiger);
    frontTasset.position.set(0, -0.025 * S, Math.max(hipSlice.rz, 0.11 * S) + 0.012 * S);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();
    mountSurfaceDecal('decal_tasset_front', frontTasset, decalTigerMat, [pelvisW * 0.52, 0.13 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const backTassetGeo = makeRoundedBox(pelvisW * 0.62, 0.15 * S, 0.026 * S, 0.009 * S, 2, 2.3, 0.94);
    const backTasset = makeMesh('oni_back_tasset', backTassetGeo, matTiger);
    backTasset.position.set(0, -0.02 * S, -(Math.max(hipSlice.rz, 0.11 * S) + 0.012 * S));
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();
    mountSurfaceDecal('decal_tasset_back', backTasset, decalTigerMat, [pelvisW * 0.55, 0.12 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const torsoMesh = markNamedPart(makeMesh('oni_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: 92,
        lapelFlare: 0.014 * S,
        hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_haori_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_obi_belt', obiGeo, matTiger)));
    obiGeo.dispose();

    const ropePts = [];
    const ropeY = 0.085 * S;
    const ropeSegs = 20;
    for (let i = 0; i <= ropeSegs; i++) {
        const ang = (i / ropeSegs) * Math.PI * 2;
        ropePts.push(torsoSpec.evalOuterSurfaceAt(ropeY, ang, 0.014 * S));
    }
    const shimenawaGeo = makeTaperedTube(ropePts, 0.020 * S, 28, 10, { closed: true });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_shimenawa_rope', shimenawaGeo, matRope)));
    shimenawaGeo.dispose();

    const frontClaspPos = torsoSpec.evalOuterSurfaceAt(ropeY, 0, 0.024 * S);
    const frontClaspGeo = makeLatheProfile([[0, -0.014 * S], [0.034 * S, -0.012 * S], [0.040 * S, 0], [0.034 * S, 0.012 * S], [0, 0.014 * S]], 16);
    const frontClasp = makeMesh('oni_belt_clasp', frontClaspGeo, matBrass);
    frontClasp.rotation.x = Math.PI * 0.5;
    frontClasp.position.set(frontClaspPos[0], frontClaspPos[1], frontClaspPos[2]);
    trunk.torsoPivot.add(frontClasp);
    frontClaspGeo.dispose();

    const claspGemGeo = makeLatheProfile([[0, -0.010 * S], [0.020 * S, 0], [0, 0.012 * S]], 12);
    const claspGem = makeMesh('oni_belt_core', claspGemGeo, matCore, false);
    claspGem.rotation.x = Math.PI * 0.5;
    claspGem.position.set(frontClaspPos[0], frontClaspPos[1], frontClaspPos[2] + 0.010 * S);
    trunk.torsoPivot.add(claspGem);
    claspGemGeo.dispose();

    const backKnotPos = torsoSpec.evalOuterSurfaceAt(ropeY + 0.012 * S, Math.PI, 0.032 * S);
    const backKnotGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.068 * S, 0.026 * S, 2, 2.4);
    const backKnot = markNamedPart(makeMesh('oni_back_rope_knot', backKnotGeo, matRope));
    backKnot.position.set(backKnotPos[0], backKnotPos[1], backKnotPos[2]);
    trunk.torsoPivot.add(backKnot);
    backKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bowPts = [
            [backKnotPos[0] + sgn * 0.02 * S, backKnotPos[1] + 0.01 * S, backKnotPos[2] + 0.008 * S],
            [backKnotPos[0] + sgn * 0.105 * S, backKnotPos[1] + 0.045 * S, backKnotPos[2] - 0.028 * S],
            [backKnotPos[0] + sgn * 0.115 * S, backKnotPos[1] - 0.032 * S, backKnotPos[2] - 0.034 * S],
            [backKnotPos[0] + sgn * 0.025 * S, backKnotPos[1] - 0.015 * S, backKnotPos[2] + 0.005 * S]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.016 * S, 0.024 * S, 0.022 * S, 0.015 * S], 14, 8);
        trunk.torsoPivot.add(makeMesh(`oni_rope_bow_${sideTag}`, bowGeo, matRope));
        bowGeo.dispose();

        const tailPts = [
            [backKnotPos[0] + sgn * 0.035 * S, backKnotPos[1] - 0.02 * S, backKnotPos[2] - 0.01 * S],
            [backKnotPos[0] + sgn * 0.065 * S, backKnotPos[1] - 0.11 * S, backKnotPos[2] - 0.038 * S],
            [backKnotPos[0] + sgn * 0.085 * S, backKnotPos[1] - 0.19 * S, backKnotPos[2] - 0.052 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.018 * S, 0.016 * S, 0.012 * S], 10, 8);
        trunk.torsoPivot.add(makeMesh(`oni_rope_tail_${sideTag}`, tailGeo, matRope));
        tailGeo.dispose();

        const bellGeo = makeLatheProfile([[0, -0.024 * S], [0.018 * S, -0.020 * S], [0.026 * S, -0.004 * S], [0.022 * S, 0.018 * S], [0, 0.024 * S]], 12);
        const bell = makeMesh(`oni_back_bell_${sideTag}`, bellGeo, matBrass);
        bell.position.set(backKnotPos[0] + sgn * 0.085 * S, backKnotPos[1] - 0.205 * S, backKnotPos[2] - 0.052 * S);
        trunk.torsoPivot.add(bell);
        bellGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.28, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.022 * S,
        strapWidth: 0.028 * S,
        strapThick: 0.010 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oni_juzu_strap', strapGeo, matRope)));
    strapGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6;
        const beadY = L.torsoH * (0.84 - t * 0.68);
        const beadAng = 0.58 - t * 1.75;
        const bp = torsoSpec.evalOuterSurfaceAt(beadY, beadAng, 0.028 * S);
        const beadGeo = makeLatheProfile([[0, -L.rBead], [L.rBead, 0], [0, L.rBead]], 12);
        const bead = makeMesh(`oni_juzu_bead_${i + 1}`, beadGeo, i % 2 === 0 ? matWood : matBrass);
        bead.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(bead);
        beadGeo.dispose();
    }

    const gourdAnchor = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.042 * S);
    const gourdGeo = makeLatheProfile([
        [0, -0.072 * S], [0.036 * S, -0.064 * S], [0.050 * S, -0.028 * S],
        [0.026 * S, 0.012 * S], [0.034 * S, 0.042 * S], [0.016 * S, 0.066 * S], [0, 0.070 * S]
    ], 14);
    const gourd = markNamedPart(makeMesh('oni_sake_gourd', gourdGeo, matWood));
    gourd.position.set(gourdAnchor[0], gourdAnchor[1] - 0.035 * S, gourdAnchor[2]);
    gourd.rotation.set(0.14, 0, -0.22);
    trunk.torsoPivot.add(gourd);
    gourdGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.018 * S, 0.022 * S], [0, 0.024 * S]], 10);
    const cork = makeMesh('oni_gourd_stopper', corkGeo, matRope);
    cork.position.set(0, 0.064 * S, 0);
    gourd.add(cork);
    corkGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.078 * S, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), Math.cos(a) * 0.074 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.017 * S, 20, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('oni_neck_rope_collar', collarGeo, matRope));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('oni_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: eyeHex,
            pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -3,
            normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, teeth: matHorn },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.010 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.042 * S, earRoot[1] + L.headH * 0.46 + 0.018 * S, earRoot[2] - 0.016 * S],
            [earRoot[0] + sgn * 0.076 * S, earRoot[1] + L.headH * 0.46 + 0.042 * S, earRoot[2] - 0.036 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.017 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`oni_ear_${sideTag}`, earGeo, matSkin));
        earGeo.dispose();

        const ringCount = sideTag === 'l' ? 2 : 1;
        for (let r = 0; r < ringCount; r++) {
            const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
            const ring = makeMesh(`oni_ear_ring_${sideTag}_${r + 1}`, ringGeo, matBrass);
            ring.position.set(earRoot[0] + sgn * (0.032 + r * 0.014) * S, earRoot[1] + L.headH * 0.46 - 0.006 * S, earRoot[2] - (0.010 + r * 0.008) * S);
            ring.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ring);
            ringGeo.dispose();
        }
    }

    const headCenterY = L.headH * 0.46;
    const hornSides = hornStyle === 'single_asymmetric' ? [1, -1] : [1, -1];
    for (const sgn of hornSides) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const isBroken = hornStyle === 'single_asymmetric' && sgn < 0;
        const hRoot = evalVinylHeadPoint(L.headH, sgn * 32, 46, -0.014 * S);
        const hPts = isBroken
            ? [
                [hRoot[0], hRoot[1] + headCenterY, hRoot[2]],
                [hRoot[0] + sgn * 0.026 * S, hRoot[1] + headCenterY + 0.055 * S, hRoot[2] + 0.024 * S]
            ]
            : [
                [hRoot[0], hRoot[1] + headCenterY, hRoot[2]],
                [hRoot[0] + sgn * 0.038 * S, hRoot[1] + headCenterY + 0.075 * S, hRoot[2] + 0.040 * S],
                [hRoot[0] + sgn * 0.052 * S, hRoot[1] + headCenterY + 0.148 * S, hRoot[2] + 0.052 * S],
                [hRoot[0] + sgn * 0.044 * S, hRoot[1] + headCenterY + 0.205 * S, hRoot[2] + 0.032 * S]
            ];
        const hRadii = isBroken
            ? [L.rHornBase, L.rHornBase * 0.68]
            : [L.rHornBase, L.rHornBase * 0.78, L.rHornBase * 0.44, 0.006 * S];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, hRadii, isBroken ? 6 : 14, 10), 0.10);
        trunk.headPivot.add(markNamedPart(makeMesh(`oni_horn_${sideTag}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rHornBase * 0.94, 0.007 * S, 6, 14);
        const band = makeMesh(`oni_horn_band_${sideTag}`, bandGeo, matBrass);
        band.position.set(hRoot[0] + sgn * 0.010 * S, hRoot[1] + headCenterY + 0.022 * S, hRoot[2] + 0.012 * S);
        band.rotation.set(Math.PI * 0.36, 0, -sgn * 0.28);
        trunk.headPivot.add(band);
        bandGeo.dispose();
    }

    if (hornStyle === 'oni_crown') {
        const crownPts = [];
        for (let i = -4; i <= 4; i++) {
            const pt = evalVinylHeadPoint(L.headH, i * 16, 30, 0.012 * S);
            crownPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.015 * S, 16, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('oni_iron_diadem', crownGeo, matIron)));
        crownGeo.dispose();

        const crestPos = evalVinylHeadPoint(L.headH, 0, 36, 0.024 * S);
        const crestGeo = makeRoundedBox(0.052 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.4);
        const crest = makeMesh('oni_diadem_crest', crestGeo, matBrass);
        crest.position.set(crestPos[0], crestPos[1] + headCenterY, crestPos[2]);
        trunk.headPivot.add(crest);
        crestGeo.dispose();

        const crestGemGeo = makeLatheProfile([[0, -0.008 * S], [0.015 * S, 0], [0, 0.010 * S]], 10);
        const crestGem = makeMesh('oni_diadem_core', crestGemGeo, matCore, false);
        crestGem.rotation.x = Math.PI * 0.5;
        crestGem.position.set(crestPos[0], crestPos[1] + headCenterY, crestPos[2] + 0.012 * S);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.066 * S,
            rJoint: 0.054 * S,
            rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.16,
            yEndFrac: 0.84,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`oni_bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const studAng = (k - 1) * 0.72 + (side === 'l' ? 0.45 : -0.45);
            const rStudOff = 0.062 * S;
            const studGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.002 * S], [0, 0.018 * S]], 8);
            const stud = makeMesh(`oni_bracer_stud_${side}_${k + 1}`, studGeo, matBrass);
            stud.position.set(Math.sin(studAng) * rStudOff, -L.lowerArmLen * 0.48, Math.cos(studAng) * rStudOff);
            stud.rotation.set(Math.cos(studAng) * Math.PI * 0.5, 0, -Math.sin(studAng) * Math.PI * 0.5);
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.9 + pauldronsTier * 0.10);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.65 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`oni_pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, 0.115 * S, 0.006 * S, 2, 2.4);
            const trim = makeMesh(`oni_pauldron_trim_${side}`, trimGeo, matBrass);
            trim.position.set(sgn * (pW * 0.42), 0.034 * S, 0);
            trim.rotation.z = -sgn * 0.44;
            pPivot.add(trim);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.010 * S, 0.042 * S], [0, 0.068 * S]], 10);
                const spike = makeMesh(`oni_pauldron_spike_${side}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.50), 0.045 * S, 0);
                spike.rotation.z = -sgn * 0.52;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    if (pauldronsTier >= 3) {
        const haloCenterY = trunk.toUpperTorsoY(L.torsoH * 0.78);
        const haloZ = -(L.torsoD * 0.5 + 0.085 * S);
        const haloPts = [];
        for (let i = 0; i <= 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            haloPts.push([Math.sin(a) * L.rHalo, haloCenterY + Math.cos(a) * L.rHalo, haloZ]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.014 * S, 28, 8, { closed: true });
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('oni_raijin_halo', haloGeo, matIron)));
        haloGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `oni_halo_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.08 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.42],
                [sgn * 0.14 * S, haloCenterY - 0.10 * S, haloZ],
                0.014 * S,
                matIron,
                { embed: 0.022 * S, parent: trunk.upperTorsoHost }
            );
        }

        const drumAngles = [-0.92, 0, 0.92];
        for (const [idx, ang] of drumAngles.entries()) {
            const dx = Math.sin(ang) * L.rHalo;
            const dy = haloCenterY + Math.cos(ang) * L.rHalo;
            const drumGeo = makeLatheProfile([
                [0, -0.032 * S], [L.rDrum * 0.88, -0.030 * S], [L.rDrum, 0],
                [L.rDrum * 0.88, 0.030 * S], [0, 0.032 * S]
            ], 16);
            const drum = makeMesh(`oni_taiko_drum_${idx + 1}`, drumGeo, matWood);
            drum.rotation.x = Math.PI * 0.5;
            drum.position.set(dx, dy, haloZ);
            trunk.upperTorsoHost.add(drum);
            drumGeo.dispose();

            const drumRimGeo = new THREE.TorusGeometry(L.rDrum * 0.96, 0.008 * S, 6, 16);
            const drumRim = makeMesh(`oni_taiko_rim_${idx + 1}`, drumRimGeo, matBrass);
            drumRim.position.set(dx, dy, haloZ);
            trunk.upperTorsoHost.add(drumRim);
            drumRimGeo.dispose();

            mountSurfaceDecal(`decal_taiko_front_${idx + 1}`, drum, decalTomoeMat, [L.rDrum * 1.56, L.rDrum * 1.56], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
            mountSurfaceDecal(`decal_taiko_back_${idx + 1}`, drum, decalTomoeMat, [L.rDrum * 1.56, L.rDrum * 1.56], {
                face: '-y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.074 * S,
            rJoint: 0.060 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.78,
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`oni_greave_${side}`, greaveGeo, matIron));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matVest,
            sole: matIron,
            hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0.01 * S, L.headRz * 0.85], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.12 * S, 0.02 * S, -0.02 * S], [0.22, 0, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_oni_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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