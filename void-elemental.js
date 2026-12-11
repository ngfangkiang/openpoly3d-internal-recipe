// Asset: void_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Void Elemental (biped_humanoid) with arcane rift core, tiered obsidian pauldrons, 3 headgear styles, and dorsal rift halo.

export const meta = {
    id: 'void_elemental',
    name: 'Void Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'arcane_caster'],
    sceneTags: ['character', 'elemental', 'void', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'astral_eclipse', 'crimson_rift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'void_crown', options: ['void_crown', 'eclipse_hood', 'obsidian_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Weaver',
            values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'void_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Void Wisp',
            values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'eclipse_hood', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Rift Sovereign',
            values: { colorway: 'astral_eclipse', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'obsidian_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Eclipse Awakening',
            values: { colorway: 'abyssal_violet', accentColor: '#FF3B6B', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'void_crown', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Harbinger',
            values: { colorway: 'crimson_rift', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'eclipse_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['void_rift_staff', 'obsidian_rune_shield', 'arcane_void_portal', 'astral_crystal_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'astral_eclipse', 'crimson_rift'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['void_crown', 'eclipse_hood', 'obsidian_helm'], 'void_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_violet: {
            body: '#2C2348',
            obsidian: '#3B394F',
            cloth: '#4F3878',
            leather: '#2D243C',
            metal: '#D4A24C',
            energy: '#B84DFF',
            visor: '#8FD3F4'
        },
        astral_eclipse: {
            body: '#1F2C4A',
            obsidian: '#364156',
            cloth: '#2E4C7D',
            leather: '#212A3E',
            metal: '#C4D0DE',
            energy: '#00E5FF',
            visor: '#A8E6FF'
        },
        crimson_rift: {
            body: '#3C1F30',
            obsidian: '#45343D',
            cloth: '#7A2A48',
            leather: '#2E1E28',
            metal: '#C98F4B',
            energy: '#FF3B6B',
            visor: '#FFB3C6'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
    const energyHex = resolveHex(accentColor, pal.energy);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rHalo: 0.245 * S,
        rCore: 0.048 * S,
        rCollar: 0.072 * S,
        rEye: 0.068 * 0.42 * S
    });

    const matVoidBody = makeMat('mat_void_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.08, aoMode: 'cool', aoBottom: 0.72
    });
    const matObsidian = makeMat('mat_void_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_void_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_void_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_void_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matEnergy = makeMat('mat_void_energy', 'emissive_core', {
        color: energyHex, roughness: 0.12, metalness: 0.14,
        emissive: energyHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.35,
        nightEmissive: energyHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVisor = makeMat('mat_void_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.28,
        emissive: energyHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.15,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    registerMaterialEffect(matEnergy, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matRuneSeal = makeCanvasDecal('mat_void_rune_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1B1630';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = energyHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.66;
            const py = cy + Math.sin(a) * rad * 0.66;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = energyHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VOID', cx, cy + rad * 0.52, w * 0.44);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.22,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.20,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const eHex = rHex(applied.accentColor, p.energy);
        if (matByName.mat_void_body) matByName.mat_void_body.color.set(p.body);
        if (matByName.mat_void_obsidian) matByName.mat_void_obsidian.color.set(p.obsidian);
        if (matByName.mat_void_cloth) matByName.mat_void_cloth.color.set(p.cloth);
        if (matByName.mat_void_leather) matByName.mat_void_leather.color.set(p.leather);
        if (matByName.mat_void_metal) matByName.mat_void_metal.color.set(p.metal);
        if (matByName.mat_void_energy) {
            matByName.mat_void_energy.color.set(eHex);
            setDayEmissive(matByName.mat_void_energy, eHex, 0.35);
            setNightEmissive(matByName.mat_void_energy, eHex, 1.45);
        }
        if (matByName.mat_void_visor) {
            matByName.mat_void_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_void_visor, eHex, 0.15);
            setNightEmissive(matByName.mat_void_visor, eHex, 0.65);
        }
        if (matByName.mat_void_rune_seal) {
            setDayEmissive(matByName.mat_void_rune_seal, eHex, 0.20);
            setNightEmissive(matByName.mat_void_rune_seal, eHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('void_torso', torsoSpec.makeTorsoGeo(), matVoidBody));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('void_ritual_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('obsidian_cuirass', cuirassGeo, matObsidian));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('astral_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('astral_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
    const buckleGem = makeMesh('astral_belt_gem', buckleGemGeo, matEnergy, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.scale.set(0.85, 1.25, 0.65);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.14 * S, 0.016 * S, 2.2 / (0.11 * S), 0.6 / (0.14 * S), { oval: 0.45 }), 0.12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matObsidian);
        tasset.position.set(sgn * (pelvisW * 0.48), -0.02 * S, 0.015 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.46, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
    }
    tassetGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.25, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('void_grimoire_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.06, 1.22, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('pouch_brass_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.022 * S, pouchPos[1] - 0.018 * S, pouchPos[2] + 0.006 * S);
    pouchClasp.rotation.set(0.06, 1.22, -0.08);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.08, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const strapMesh = markNamedPart(makeMesh('astral_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const vialGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0.002 * S], [0.011 * S, 0.012 * S], [0.010 * S, 0.026 * S], [0.005 * S, 0.032 * S], [0, 0.034 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const frac = 0.24 + i * 0.24;
        const yV = L.torsoH * (0.84 - frac * 0.62);
        const angV = 0.62 - frac * 1.38;
        const vPos = torsoSpec.evalOuterSurfaceAt(yV, angV, 0.018 * S);
        const vial = makeMesh(`bandolier_vial_${i + 1}`, vialGeo, i === 1 ? matEnergy : matMetal, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.set(0.12, angV, 0.42 + (rand() - 0.5) * 0.08);
        trunk.torsoPivot.add(vial);
    }
    vialGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCore * 1.24, -0.012 * S], [L.rCore * 1.34, 0.004 * S],
        [L.rCore * 1.12, 0.014 * S], [L.rCore * 0.82, 0.008 * S], [0, 0.004 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('void_core_bezel', coreBezelGeo, matMetal));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    mountSurfaceDecal('void_core_rune_decal', coreBezel, matRuneSeal, [L.rCore * 1.65, L.rCore * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: coreBezel
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.016 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y' }
    });
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)), 0.18);
    const coreCrystal = markNamedPart(makeMesh('void_core_crystal', coreCrystalGeo, matEnergy, false));
    coreCrystal.scale.set(0.82, 1.28, 0.68);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matVoidBody);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [L.rCollar * 0.86, 0], [L.rCollar * 1.22, 0.006 * S], [L.rCollar * 1.28, 0.022 * S],
        [L.rCollar * 1.06, 0.036 * S], [L.rCollar * 0.86, 0.032 * S], [L.rCollar * 0.86, 0]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('astral_neck_collar', collarGeo, matMetal));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('void_head', makeVinylHead(L.headH, 20), matVoidBody));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: energyHex, scleraColor: '#19132B',
            pupilShape: 'slit', highlightStyle: 'star', showLash: true, showEyelid: true,
            eyelidColor: pal.body, skinMat: matVoidBody
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
        const cheekPos = evalVinylHeadPoint(L.headH, sgn * 30, -14, 0.002 * S);
        const cheekMarkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);
        const cheekMark = makeMesh(`cheek_rune_${sgn > 0 ? 'l' : 'r'}`, cheekMarkGeo, matEnergy, false);
        cheekMark.position.set(cheekPos[0], cheekPos[1] + L.headH * 0.46, cheekPos[2]);
        cheekMark.scale.set(1.2, 0.55, 0.45);
        trunk.headPivot.add(cheekMark);
        cheekMarkGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matVoidBody, nose: matVoidBody, lip: matObsidian
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'void_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matCloth, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.016 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.014 * S, 24, 8, { closed: true, profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('void_crown_band', circletGeo, matMetal)));
        circletGeo.dispose();

        const spireAngles = [0, 38, -38, 78, -78];
        for (let i = 0; i < spireAngles.length; i++) {
            const az = spireAngles[i];
            const isCenter = i === 0;
            const spireH = (isCenter ? 0.115 : (Math.abs(az) < 50 ? 0.085 : 0.065)) * S;
            const basePt = evalVinylHeadPoint(L.headH, az, 48, 0.012 * S);
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S * (isCenter ? 1.2 : 0.9), spireH, 5)), 0.16);
            const spireMesh = makeMesh(`void_crown_spire_${i + 1}`, spireGeo, isCenter ? matEnergy : matObsidian);
            spireMesh.position.set(basePt[0], basePt[1] + L.headH * 0.46 + spireH * 0.42, basePt[2]);
            spireMesh.rotation.set(-0.18 * Math.cos((az * Math.PI) / 180), (az * Math.PI) / 180, -0.22 * Math.sin((az * Math.PI) / 180));
            trunk.headPivot.add(spireMesh);
            spireGeo.dispose();
        }
    } else if (headgearStyle === 'eclipse_hood') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matObsidian, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browOverhang: 0.022 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('eclipse_hood_shell', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 56, 0.044 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.18);
        const crestMesh = makeMesh('eclipse_hood_crest', crestGeo, matEnergy, false);
        crestMesh.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        crestMesh.scale.set(0.85, 1.35, 0.55);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matCloth, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 52, chinGuard: false, browPeak: 0.018 * S };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('obsidian_helm_shell', helmGeo, matObsidian));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('obsidian_helm_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const h0 = evalVinylHeadPoint(L.headH, sgn * 66, 46, 0.016 * S);
            const hornPts = [
                [h0[0], h0[1] + L.headH * 0.46, h0[2]],
                [h0[0] + sgn * 0.065 * S, h0[1] + L.headH * 0.46 + 0.055 * S, h0[2] - 0.025 * S],
                [h0[0] + sgn * 0.095 * S, h0[1] + L.headH * 0.46 + 0.145 * S, h0[2] - 0.065 * S]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.026 * S, 0.018 * S, 0.005 * S], 12, 8), 0.14);
            trunk.headPivot.add(makeMesh(`obsidian_horn_${side}`, hornGeo, matMetal));
            hornGeo.dispose();
        }
    }

    const haloZ = -(L.torsoD * 0.5 + 0.072 * S);
    const haloY = trunk.toUpperTorsoY(L.torsoH * 0.74);
    const dorsalBracketGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    const dorsalBracket = markNamedPart(makeMesh('dorsal_rift_bracket', dorsalBracketGeo, matMetal));
    dorsalBracket.position.set(0, haloY, -(L.torsoD * 0.5 + 0.018 * S));
    trunk.upperTorsoHost.add(dorsalBracket);
    dorsalBracketGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `dorsal_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.036 * S, haloY, -(L.torsoD * 0.46)],
            [sgn * 0.024 * S, haloY, haloZ + 0.012 * S],
            [0.012 * S, 0.010 * S],
            matObsidian,
            { embed: 0.018 * S, parent: trunk.upperTorsoHost }
        );
    }

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloY, haloZ], {
        role: 'arcane_halo', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const haloPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        haloPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloPts, 0.015 * S, 28, 8, { closed: true, profile: 'd_trim' });
    haloPivot.add(markNamedPart(makeMesh('rift_halo_ring', haloRingGeo, matMetal)));
    haloRingGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.18);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const nodeMesh = makeMesh(`halo_obsidian_node_${i + 1}`, nodeGeo, matObsidian);
        nodeMesh.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
        nodeMesh.rotation.z = a;
        haloPivot.add(nodeMesh);

        const aPip = (i / 4) * Math.PI * 2;
        const pipMesh = makeMesh(`halo_energy_pip_${i + 1}`, pipGeo, matEnergy, false);
        pipMesh.position.set(Math.cos(aPip) * (L.rHalo - 0.016 * S), Math.sin(aPip) * (L.rHalo - 0.016 * S), 0);
        pipMesh.rotation.z = aPip;
        haloPivot.add(pipMesh);
    }
    nodeGeo.dispose();
    pipGeo.dispose();

    if (pauldronsTier >= 2) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.088 * S, 5)), 0.18);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const shard = makeMesh(`orbiting_void_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matEnergy : matObsidian, false);
            shard.position.set(Math.cos(a) * (L.rHalo + 0.072 * S), Math.sin(a) * (L.rHalo + 0.072 * S), -0.012 * S);
            shard.rotation.z = a - Math.PI * 0.5;
            shard.userData.allowFloat = true;
            haloPivot.add(shard);
        }
        shardGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matVoidBody, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`obsidian_bracer_${side}`, bracerGeo, matObsidian)));
        bracerGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88,
            clearance: 0.018 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristRingGeo, matMetal));
        wristRingGeo.dispose();

        const wristGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
        const wristGem = makeMesh(`bracer_rune_gem_${side}`, wristGemGeo, matEnergy, false);
        wristGem.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(wristGem);
        wristGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matVoidBody, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.36,
                clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh(`shoulder_band_${side}`, capGeo, matMetal));
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`obsidian_pauldron_${side}`, pGeo, matObsidian));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.18);
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matEnergy, false);
            pGem.position.set(sgn * (pW * 0.44), 0.048 * S, 0.012 * S);
            pGem.scale.set(0.85, 1.35, 0.85);
            pPivot.add(pGem);
            pGemGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.105 * S, 5)), 0.16);
                const fin = makeMesh(`pauldron_monolith_fin_${side}`, finGeo, matMetal);
                fin.position.set(sgn * (pW * 0.52), 0.088 * S, -0.014 * S);
                fin.rotation.set(-0.18, 0, -sgn * 0.48);
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.68,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`obsidian_greave_${side}`, greaveGeo, matObsidian));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.028 * S, 0.010 * S, 2, 2.3), 0.12);
        const kneeBoss = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeBoss.position.set(0, -0.018 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeBoss);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matObsidian, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH + 0.06 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_void_elemental_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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