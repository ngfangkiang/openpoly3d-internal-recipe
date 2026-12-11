// Asset: cyber_geisha_android | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Cyber-Geisha Android with layered kimono, mechanical obi & folding war fan.
// Hardware: biped_humanoid 11/15-tier skeleton, core_pivot, obi_tail_bone chain, fan_pivot & standard sockets.

export const meta = {
    id: 'cyber_geisha_android',
    name: 'Cyber-Geisha Android with Mechanical Fan & Obi',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyberpunk', 'geisha', 'android', 'feudal_scifi', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_crimson', options: ['neon_crimson', 'porcelain_indigo', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMechanicalFan: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Geisha', values: { colorway: 'neon_crimson', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, hasMechanicalFan: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Porcelain Attendant', values: { colorway: 'porcelain_indigo', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, hasMechanicalFan: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shogunate Empress', values: { colorway: 'obsidian_gold', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, hasMechanicalFan: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Cyber-Maiko', values: { colorway: 'neon_crimson', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 3, hasMechanicalFan: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Indigo Blade-Dancer', values: { colorway: 'porcelain_indigo', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 2, hasMechanicalFan: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_tessen_war_fan', 'neon_kanzashi_headpiece', 'cyberpunk_paper_lantern', 'neo_edo_torii_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_crimson', 'porcelain_indigo', 'obsidian_gold'], 'neon_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.14, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasMechanicalFan = options.hasMechanicalFan !== undefined ? Boolean(options.hasMechanicalFan) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasMechanicalFan, nightMode, scale: S });

    const PALETTES = {
        neon_crimson: {
            kimono: '#B8293D', trim: '#232836', chassis: '#1E232E', metal: '#D4A24C',
            skin: '#F5ECE6', lip: '#C92A42', hair: '#232734', neon: '#00E5FF', silk: '#F2E5D5'
        },
        porcelain_indigo: {
            kimono: '#2C4C8E', trim: '#1D2434', chassis: '#DFE7F0', metal: '#B8C4D0',
            skin: '#F4EDE8', lip: '#D6455D', hair: '#262B3A', neon: '#FF3B6B', silk: '#EAF0F8'
        },
        obsidian_gold: {
            kimono: '#2D243B', trim: '#3B2820', chassis: '#1A1E28', metal: '#E6B84C',
            skin: '#F2E4DA', lip: '#B83244', hair: '#21242E', neon: '#FF9E2C', silk: '#EFE2C8'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_crimson;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        obiBotY: 0.045 * S,
        obiTopY: 0.175 * S,
        rFan: 0.21 * S
    });

    const matSkin = makeMat('mat_geisha_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04 });
    const matLip = makeMat('mat_geisha_lip', 'organic_skin', { color: pal.lip, roughness: 0.26, metalness: 0.02 });
    const matBlush = makeMat('mat_geisha_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matKimono = makeMat('mat_geisha_kimono', 'cloth_accent', { color: pal.kimono, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSilk = makeMat('mat_geisha_silk', 'cloth_accent', { color: pal.silk, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_geisha_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.06, microKind: 'carbon_weave' });
    const matChassis = makeMat('mat_geisha_chassis', 'primary_surface', { color: pal.chassis, roughness: 0.36, metalness: 0.18, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_geisha_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_geisha_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matNeon = makeMat('mat_geisha_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.12,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    registerMaterialEffect(matNeon, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    const matObiEmblem = makeCanvasDecal('mat_obi_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', { bgColor: pal.trim, primaryColor: pal.metal, accentColor: neonHex, transparentBg: false });
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35, nightEmissive: neonHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    const matFanDecal = makeCanvasDecal('mat_fan_motif', (ctx, w, h) => {
        ctx.fillStyle = pal.silk;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kimono;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.72, w * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 5; i++) {
            const rArc = w * (0.14 + i * 0.085);
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.92, rArc, Math.PI * 1.12, Math.PI * 1.88);
            ctx.stroke();
        }
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.30);
        ctx.lineTo(w * 0.38, h * 0.30);
        ctx.lineTo(w * 0.46, h * 0.20);
        ctx.lineTo(w * 0.86, h * 0.20);
        ctx.stroke();
    }, { size: 256, roughness: 0.44, metalness: 0.12, nightEmissive: neonHex, nightEmissiveIntensity: 0.30, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_crimson;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_geisha_kimono) matByName.mat_geisha_kimono.color.set(p.kimono);
        if (matByName.mat_geisha_silk) matByName.mat_geisha_silk.color.set(p.silk);
        if (matByName.mat_geisha_trim) matByName.mat_geisha_trim.color.set(p.trim);
        if (matByName.mat_geisha_chassis) matByName.mat_geisha_chassis.color.set(p.chassis);
        if (matByName.mat_geisha_metal) matByName.mat_geisha_metal.color.set(p.metal);
        if (matByName.mat_geisha_skin) matByName.mat_geisha_skin.color.set(p.skin);
        if (matByName.mat_geisha_lip) matByName.mat_geisha_lip.color.set(p.lip);
        if (matByName.mat_geisha_hair) matByName.mat_geisha_hair.color.set(p.hair);
        if (matByName.mat_geisha_neon) {
            matByName.mat_geisha_neon.color.set(nHex);
            setDayEmissive(matByName.mat_geisha_neon, nHex, 0.28);
            setNightEmissive(matByName.mat_geisha_neon, nHex, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matChassis);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('android_torso_core', torsoSpec.makeTorsoGeo(), matChassis));
    trunk.torsoPivot.add(torsoMesh);

    const kimonoGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('kimono_bodice', kimonoGeo, matKimono)));
    kimonoGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.086 * S, 0.028 * S], [0.076 * S, 0.058 * S], [0.062 * S, 0.058 * S], [0, 0.052 * S]
    ], 16);
    const kimonoCollar = makeMesh('kimono_eri_collar', collarGeo, matSilk);
    kimonoCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.045 * S), -0.008 * S);
    trunk.upperTorsoHost.add(kimonoCollar);
    collarGeo.dispose();

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.006 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(L.obiTopY, -0.85, 0.006 * S);
    const asymSashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyber_chest_sash', asymSashGeo, matMetal)));
    asymSashGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, L.obiBotY, L.obiTopY, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyber_obi_belt', obiGeo, matTrim)));
    obiGeo.dispose();

    const obijimeGeo = makeConformedGarmentShell(torsoSpec, (L.obiBotY + L.obiTopY) * 0.5 - 0.012 * S, (L.obiBotY + L.obiTopY) * 0.5 + 0.012 * S, {
        isTrimBand: true, thickness: 0.012 * S
    });
    trunk.torsoPivot.add(makeMesh('obi_cord_obijime', obijimeGeo, matMetal));
    obijimeGeo.dispose();

    const obiFrontPos = torsoSpec.evalOuterSurfaceAt((L.obiBotY + L.obiTopY) * 0.5, 0, 0.005 * S);
    const obidomeGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.010 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const obidome = markNamedPart(makeMesh('obi_brooch_obidome', obidomeGeo, matMetal));
    obidome.rotation.x = Math.PI * 0.5;
    obidome.position.set(obiFrontPos[0], obiFrontPos[1], obiFrontPos[2]);
    trunk.torsoPivot.add(obidome);
    obidomeGeo.dispose();
    mountSurfaceDecal('obi_emblem_decal', obidome, matObiEmblem, [0.052 * S, 0.052 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.004 });

    const obiBackPos = torsoSpec.evalOuterSurfaceAt((L.obiBotY + L.obiTopY) * 0.5 + 0.015 * S, Math.PI, -0.008 * S);
    const obiKnotGroup = makeGroup('mechanical_obi_knot');
    obiKnotGroup.position.set(0, obiBackPos[1], obiBackPos[2]);
    trunk.torsoPivot.add(obiKnotGroup);

    const hexPts = [];
    const rDrum = 0.088 * S;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * rDrum, Math.sin(a) * rDrum]);
    }
    const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.072 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    const obiDrum = markNamedPart(makeMesh('obi_taiko_drum', drumGeo, matChassis));
    obiDrum.position.set(0, 0, -0.036 * S);
    obiKnotGroup.add(obiDrum);
    drumGeo.dispose();

    const drumTrimGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.082 * S, 0.010 * S, 2, 2.4);
    const drumTrim = makeMesh('obi_drum_clasp', drumTrimGeo, matMetal);
    drumTrim.position.set(0, 0, -0.036 * S);
    obiKnotGroup.add(drumTrim);
    drumTrimGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.torsoPivot, [0, obiBackPos[1], obiBackPos[2] - 0.076 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const rCore = 0.036 * S;
    const coreGeo = makeLatheProfile([
        [0, 0], [rCore, 0], [rCore * 0.92, 0.014 * S], [rCore * 0.60, 0.022 * S], [0, 0.024 * S]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('obi_energy_core', coreGeo, matNeon, false));
    coreMesh.rotation.x = -Math.PI * 0.5;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    if (pauldronsTier >= 2) {
        const wingPts = [
            [0, -0.032 * S], [0.165 * S, -0.068 * S], [0.215 * S, 0.018 * S], [0.155 * S, 0.072 * S], [0.018 * S, 0.038 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
        const wingEdgeGeo = makeRoundedBox(0.135 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingHolder = makeGroup(`obi_wing_${side}_holder`);
            wingHolder.position.set(sgn * 0.048 * S, 0.012 * S, -0.034 * S);
            wingHolder.rotation.set(0.12, -sgn * 0.34, sgn * 0.22);
            obiKnotGroup.add(wingHolder);
            const wingMesh = markNamedPart(makeMesh(`obi_butterfly_wing_${side}`, wingGeo, matKimono));
            wingMesh.scale.x = sgn;
            wingHolder.add(wingMesh);
            const edgeStrip = makeMesh(`obi_wing_neon_${side}`, wingEdgeGeo, matNeon, false);
            edgeStrip.position.set(sgn * 0.115 * S, 0.024 * S, -0.014 * S);
            edgeStrip.rotation.z = sgn * 0.16;
            wingHolder.add(edgeStrip);
        }
        wingGeo.dispose();
        wingEdgeGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const finGeo = makeRoundedBox(0.026 * S, 0.145 * S, 0.018 * S, 0.006 * S, 2, 2.4, 0.72);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fin = makeMesh(`obi_halo_fin_${side}`, finGeo, matMetal);
            fin.position.set(sgn * 0.075 * S, 0.105 * S, -0.042 * S);
            fin.rotation.set(-0.18, 0, -sgn * 0.38);
            obiKnotGroup.add(fin);
        }
        finGeo.dispose();
    }

    const obiTailPivot = makeBonePivot('obi_tail_pivot', trunk.torsoPivot, [0, obiBackPos[1] - 0.04 * S, obiBackPos[2] - 0.03 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 45], y: [-20, 20], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0, 0],
        [0.018 * S, -0.14 * S, -0.032 * S],
        [0.032 * S, -0.28 * S, -0.058 * S],
        [0.040 * S, -0.42 * S, -0.075 * S]
    ];
    const obiTailRig = makeSkinnedTube('obi_sash_tail', tailPts, [0.038 * S, 0.046 * S, 0.052 * S, 0.044 * S], matSilk, {
        boneCount: 3, bonePrefix: 'obi_tail', parent: obiTailPivot, pinRoot: true,
        profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
    });
    obiTailRig.mesh.receiveShadow = false;

    const skirtBackGeo = makeCurvedPatch(0.24 * S * buildWidth, 0.26 * S, 0.018 * S, 3.2 / Math.max(0.1, 0.24 * S * buildWidth), 0.6, { oval: 0.18 });
    const skirtBack = makeMesh('kimono_skirt_back', skirtBackGeo, matKimono);
    skirtBack.rotation.y = Math.PI;
    skirtBack.position.set(0, -0.095 * S, -(hipSlice.rz + 0.018 * S));
    trunk.hipsPivot.add(skirtBack);
    skirtBackGeo.dispose();

    const skirtSideGeo = makeCurvedPatch(0.17 * S, 0.25 * S, 0.016 * S, 3.6 / Math.max(0.08, 0.17 * S), 0.5, { oval: 0.22 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skirtSide = makeMesh(`kimono_skirt_${side}`, skirtSideGeo, matKimono);
        skirtSide.rotation.y = sgn * Math.PI * 0.48;
        skirtSide.rotation.z = sgn * 0.10;
        skirtSide.position.set(sgn * (pelvisW * 0.48 + 0.014 * S), -0.09 * S, 0.01 * S);
        trunk.hipsPivot.add(skirtSide);
    }
    skirtSideGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckRingGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.066 * S, 0.012 * S], [0.060 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const neckRing = makeMesh('android_neck_ring', neckRingGeo, matChassis);
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('android_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.012 * S, 0.006 * S, 2, 2.6);
    const cheekSeamGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    const earPodGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.014 * S], [0.032 * S, 0.028 * S], [0, 0.030 * S]
    ], 14);
    const earGlowGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: neonHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`geisha_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });

        const seamPt = evalVinylHeadPoint(L.headH, sgn * 54, -14, 0.002 * S);
        const cheekSeam = makeMesh(`android_cheek_seam_${side}`, cheekSeamGeo, matChassis, false);
        cheekSeam.position.set(seamPt[0], seamPt[1] + L.headH * 0.46, seamPt[2]);
        cheekSeam.rotation.set(0.12, sgn * 0.92, -sgn * 0.35);
        trunk.headPivot.add(cheekSeam);

        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.004 * S);
        const earPod = markNamedPart(makeMesh(`cyber_ear_pod_${side}`, earPodGeo, matChassis));
        earPod.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
        earPod.rotation.z = -sgn * Math.PI * 0.5;
        trunk.headPivot.add(earPod);

        const earGlow = makeMesh(`cyber_ear_glow_${side}`, earGlowGeo, matNeon, false);
        earGlow.position.set(earPt[0] + sgn * 0.026 * S, earPt[1] + L.headH * 0.46, earPt[2]);
        earGlow.rotation.z = -sgn * Math.PI * 0.5;
        trunk.headPivot.add(earGlow);
    }
    blushGeo.dispose();
    cheekSeamGeo.dispose();
    earPodGeo.dispose();
    earGlowGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matMetal, hasTail: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const kanzashiAnchor = evalVinylHeadPoint(L.headH, 58, 56, 0.010 * S);
    const kanzashiGroup = makeGroup('kanzashi_hair_ornament');
    kanzashiGroup.position.set(kanzashiAnchor[0], kanzashiAnchor[1] + L.headH * 0.46, kanzashiAnchor[2]);
    kanzashiGroup.rotation.set(0.25, 0.65, -0.45);
    trunk.headPivot.add(kanzashiGroup);

    const combGeo = makeRoundedBox(0.095 * S, 0.042 * S, 0.016 * S, 0.008 * S, 2, 2.4, 0.85);
    kanzashiGroup.add(markNamedPart(makeMesh('kanzashi_comb', combGeo, matMetal)));
    combGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.003 * S, 0.155 * S, 8);
    for (let i = 0; i < 2; i++) {
        const pin = makeMesh(`kanzashi_pin_${i}`, pinGeo, matMetal);
        pin.position.set((i - 0.5) * 0.022 * S, 0.032 * S, -0.004 * S);
        pin.rotation.z = (i === 0 ? 0.22 : -0.18);
        kanzashiGroup.add(pin);
    }
    pinGeo.dispose();

    const blossomGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.026 * S, 0.010 * S], [0.012 * S, 0.018 * S], [0, 0.016 * S]
    ], 10);
    const blossom = makeMesh('kanzashi_neon_blossom', blossomGeo, matNeon, false);
    blossom.rotation.x = Math.PI * 0.5;
    blossom.position.set(0, 0.006 * S, 0.008 * S);
    kanzashiGroup.add(blossom);
    blossomGeo.dispose();

    const tasselGeo = makeTaperedTube([
        [0.032 * S, -0.012 * S, 0.004 * S],
        [0.048 * S, -0.062 * S, 0.010 * S],
        [0.056 * S, -0.115 * S, 0.014 * S]
    ], [0.006 * S, 0.009 * S, 0.004 * S], 8, 6);
    kanzashiGroup.add(makeMesh('kanzashi_tassel', tasselGeo, matKimono));
    tasselGeo.dispose();

    let armR = null;
    let mittenR = null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matKimono, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.92,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`furisode_cuff_${side}`, sleeveGeo, matKimono)));
        sleeveGeo.dispose();

        const cuffBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.94,
            clearance: 0.026 * S, flareTop: 0.004 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_trim_${side}`, cuffBandGeo, matMetal));
        cuffBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (side === 'r') {
            armR = arm;
            mittenR = mitten;
        }

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`cyber_pauldron_${side}`, pGeo, matChassis));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.72, 0.016 * S, 0.095 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_gold_trim_${side}`, pTrimGeo, matMetal);
            pTrim.position.set(sgn * (pW * 0.38), 0.030 * S, 0);
            pTrim.rotation.z = -sgn * 0.42;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.105 * S, 0.016 * S, 2.6 / Math.max(0.05, pW * 0.88), 1.2, { oval: 0.68 }), 0.10);
                const subMesh = makeMesh(`pauldron_lamellar_${side}`, subGeo, matKimono);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.54), -0.024 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    if (hasMechanicalFan && mittenR && armR) {
        const fanPivot = mountPivotAtLocal('fan_pivot', mittenR.host, mittenR.gripLocalPos, {
            role: 'handheld_fan', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-45, 45], y: [-60, 60], z: [-35, 35] }
        });
        const fanOffset = makeOffsetGroup(fanPivot, 'fan_pose_offset', {
            rot: [armR.handSocketForwardRot[0] - 0.18, armR.handSocketForwardRot[1] + 0.32, armR.handSocketForwardRot[2] + 0.12],
            pos: [0, 0, 0]
        });

        const handleGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const fanHandle = markNamedPart(makeMesh('mech_fan_handle', handleGeo, matChassis));
        fanHandle.position.set(0, 0.022 * S, 0);
        fanOffset.add(fanHandle);
        handleGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.028 * S, 10);
        const fanRivet = makeMesh('mech_fan_rivet', rivetGeo, matMetal);
        fanRivet.rotation.x = Math.PI * 0.5;
        fanRivet.position.set(0, 0.048 * S, 0);
        fanOffset.add(fanRivet);
        rivetGeo.dispose();

        const fanPts = [];
        const arcSpan = Math.PI * 0.68;
        const arcSteps = 10;
        const rInner = 0.055 * S;
        for (let i = 0; i <= arcSteps; i++) {
            const ang = -arcSpan * 0.5 + (i / arcSteps) * arcSpan;
            fanPts.push([Math.sin(ang) * L.rFan, Math.cos(ang) * L.rFan]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const ang = -arcSpan * 0.5 + (i / arcSteps) * arcSpan;
            fanPts.push([Math.sin(ang) * rInner, Math.cos(ang) * rInner]);
        }
        const bladeGeo = makeBeveledExtrude(fanPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
        const fanBlade = markNamedPart(makeMesh('mech_fan_blade', bladeGeo, matSilk));
        fanBlade.position.set(0, 0.048 * S, 0);
        fanOffset.add(fanBlade);
        bladeGeo.dispose();

        mountSurfaceDecal('mech_fan_front_decal', fanBlade, matFanDecal, [L.rFan * 1.15, L.rFan * 0.62], {
            face: '+z', surfaceOffset: 0.004, offsetUV: [0, 0.018 * S]
        });

        const ribGeo = makeRoundedBox(0.011 * S, L.rFan * 1.02, 0.015 * S, 0.003 * S, 2, 2.2, 0.76);
        const tipGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.016 * S, 0.003 * S, 2, 2.2);
        const ribCount = 7;
        for (let i = 0; i < ribCount; i++) {
            const ang = -arcSpan * 0.5 + (i / (ribCount - 1)) * arcSpan;
            const rib = makeMesh(`mech_fan_rib_${i}`, ribGeo, i === 0 || i === ribCount - 1 ? matMetal : matChassis);
            rib.position.set(Math.sin(ang) * (L.rFan * 0.51), 0.048 * S + Math.cos(ang) * (L.rFan * 0.51), 0);
            rib.rotation.z = -ang;
            fanOffset.add(rib);
            if (i % 2 === 0) {
                const tip = makeMesh(`mech_fan_tip_${i}`, tipGeo, matNeon, false);
                tip.position.set(Math.sin(ang) * (L.rFan * 0.96), 0.048 * S + Math.cos(ang) * (L.rFan * 0.96), 0);
                tip.rotation.z = -ang;
                fanOffset.add(tip);
            }
        }
        ribGeo.dispose();
        tipGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matChassis, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeRingGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.22,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`cyber_knee_guard_${side}`, kneeRingGeo, matMetal));
        kneeRingGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matChassis, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.44, 0.06 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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