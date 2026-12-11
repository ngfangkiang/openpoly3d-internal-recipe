// Asset: grey_alien | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Zeta Reticuli grey alien visitor with glossy obsidian eyes, xenotech jumpsuit, dorsal anti-grav pack, and modular headgear.
// Rig: biped_humanoid (lite_11 / standard_15 hybrid skinned) + core_pivot + pauldron_l/r_pivot + 6-channel facial morphs.

export const meta = {
    id: 'grey_alien',
    name: 'Grey Alien',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'alien', 'scifi', 'space', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'roswell_grey', options: ['roswell_grey', 'zeta_sage', 'nebula_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'none', options: ['none', 'neural_circlet', 'eva_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Roswell Visitor', values: { colorway: 'roswell_grey', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slender Scout', values: { colorway: 'roswell_grey', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Nebula Commander', values: { colorway: 'nebula_cobalt', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'eva_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Zeta Telepath', values: { colorway: 'zeta_sage', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'neural_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exo-Recon Unit', values: { colorway: 'zeta_sage', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'eva_visor', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_plasma_blaster', 'flying_saucer_scout', 'xenobiology_scanner_pad', 'alien_hover_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['roswell_grey', 'zeta_sage', 'nebula_cobalt'], 'roswell_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.94);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['none', 'neural_circlet', 'eva_visor'], 'none');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        roswell_grey: { skin: '#A8B3BC', suit: '#353E4A', trim: '#252B34', armor: '#DCE4EC', metal: '#9AA8B8', core: '#00E5FF', glass: '#8FD3F4' },
        zeta_sage: { skin: '#99B09E', suit: '#2E3B3B', trim: '#1F2829', armor: '#CFE0D4', metal: '#B8C4B4', core: '#52F29B', glass: '#8FF4D8' },
        nebula_cobalt: { skin: '#9BA6C4', suit: '#27304A', trim: '#1A2033', armor: '#D2DAF0', metal: '#C4B07A', core: '#FF3B6B', glass: '#A2C4F8' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.roswell_grey;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.43 * S,
        headRx: 0.225 * S,
        headRz: 0.208 * S,
        torsoH: 0.43 * S,
        torsoW: 0.31 * S * buildWidth,
        torsoD: 0.225 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.365 * S,
        shoulderHalfW: 0.182 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.090 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.092 * 0.43 * S,
        rCore: 0.028 * S,
        rVial: 0.018 * S
    });

    const matSkin = makeMat('mat_alien_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.04, aoBottom: 0.76 });
    const matSuit = makeMat('mat_alien_suit', 'cloth_accent', { color: pal.suit, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave' });
    const matTrim = makeMat('mat_alien_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'rubber' });
    const matArmor = makeMat('mat_alien_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.30, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_alien_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_alien_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_alien_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalEmblem = makeCanvasDecal('decal_alien_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1D2430';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * w * 0.16, cy + Math.sin(ang) * w * 0.16, w * 0.075, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6F2FF';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Z-51', cx, h * 0.85, w * 0.58);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.roswell_grey;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_alien_skin) matByName.mat_alien_skin.color.set(p.skin);
        if (matByName.mat_alien_suit) matByName.mat_alien_suit.color.set(p.suit);
        if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
        if (matByName.mat_alien_armor) matByName.mat_alien_armor.color.set(p.armor);
        if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
        if (matByName.mat_alien_glass) matByName.mat_alien_glass.color.set(p.glass);
        if (matByName.mat_alien_core) {
            matByName.mat_alien_core.color.set(c);
            setDayEmissive(matByName.mat_alien_core, c, 0.28);
            setNightEmissive(matByName.mat_alien_core, c, 1.35);
        }
        if (matByName.decal_alien_emblem) {
            setNightEmissive(matByName.decal_alien_emblem, c, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.19 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.032 * S, 0.012 * S, 2, 2.4, 0.78), 0.10);
    const codMesh = makeMesh('pelvis_codpiece', codGeo, matArmor);
    codMesh.position.set(0, 0.015 * S, pelvisD * 0.48);
    trunk.hipsPivot.add(codMesh);
    codGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const suitGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.012 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_suit_tunic', suitGeo, matSuit)));
    suitGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const harnessMesh = markNamedPart(makeMesh('char_chest_harness', harnessGeo, matArmor));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ribPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, sgn * 0.42, 0.004 * S);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4), 0.10);
        const ribMesh = makeMesh(`chest_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
        ribMesh.position.set(ribPos[0], trunk.toUpperTorsoY(ribPos[1]), ribPos[2]);
        ribMesh.rotation.set(0, sgn * 0.36, -sgn * 0.22);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const coreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rCore * 1.42, -0.006 * S], [L.rCore * 1.48, 0.008 * S],
        [L.rCore * 1.18, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rCore * 0.98, 0.012 * S], [L.rCore * 0.72, 0.026 * S], [0, 0.032 * S]
    ], 12);
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_core', buckleCoreGeo, matCore, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cross_chest_strap', strapGeo, matTrim)));
    strapGeo.dispose();

    for (const [idx, yFrac, az] of [[1, 0.64, 0.28], [2, 0.42, -0.34]]) {
        const nPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, az, 0.018 * S);
        const nodeGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const nodeMesh = makeMesh(`strap_node_${idx}`, nodeGeo, matMetal);
        nodeMesh.position.set(nPos[0], nPos[1], nPos[2]);
        nodeMesh.rotation.y = az;
        trunk.torsoPivot.add(nodeMesh);
        nodeGeo.dispose();
    }

    const vialHostPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.5, 0.012 * S);
    const holsterGeo = makeRoundedBox(0.044 * S, 0.082 * S, 0.046 * S, 0.010 * S, 2, 2.4);
    const holsterMesh = markNamedPart(makeMesh('hip_vial_holster', holsterGeo, matTrim));
    holsterMesh.position.set(vialHostPos[0] + 0.010 * S, 0.065 * S, 0.018 * S);
    trunk.hipsPivot.add(holsterMesh);
    holsterGeo.dispose();

    const vialGlassGeo = makeLatheProfile([
        [0, 0], [L.rVial, 0.006 * S], [L.rVial, 0.086 * S], [L.rVial * 0.72, 0.098 * S], [0, 0.098 * S]
    ], 14);
    const vialGlass = makeMesh('hip_vial_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(vialHostPos[0] + 0.016 * S, 0.045 * S, 0.022 * S);
    trunk.hipsPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialFluidGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rVial * 0.74, 0.012 * S], [L.rVial * 0.74, 0.068 * S], [0, 0.070 * S]
    ], 12);
    const vialFluid = makeMesh('hip_vial_fluid', vialFluidGeo, matCore, false);
    vialFluid.position.set(vialHostPos[0] + 0.016 * S, 0.045 * S, 0.022 * S);
    trunk.hipsPivot.add(vialFluid);
    vialFluidGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.92, 0], [L.rVial * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const vialCap = makeMesh('hip_vial_cap', vialCapGeo, matMetal);
    vialCap.position.set(vialHostPos[0] + 0.016 * S, 0.136 * S, 0.022 * S);
    trunk.hipsPivot.add(vialCap);
    vialCapGeo.dispose();

    const rightClipGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    const rightClip = makeMesh('hip_scanner_clip', rightClipGeo, matMetal);
    rightClip.position.set(-(vialHostPos[0] + 0.006 * S), 0.075 * S, 0.012 * S);
    trunk.hipsPivot.add(rightClip);
    rightClipGeo.dispose();

    const backZ = -(L.torsoD * 0.50 + 0.038 * S);
    const packBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.088 * S, 0.022 * S, 2, 2.4, 0.88), 0.12);
    const packBody = markNamedPart(makeMesh('dorsal_pack_body', packBodyGeo, matArmor));
    packBody.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packRecessGeo = makeRecessedPanel(0.125 * S, 0.15 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const packRecess = makeMesh('dorsal_pack_recess', packRecessGeo, matTrim);
    packRecess.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.61), backZ - 0.044 * S);
    trunk.upperTorsoHost.add(packRecess);
    packRecessGeo.dispose();

    const packCoreGeo = makeRoundedBox(0.026 * S, 0.105 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const packCore = makeMesh('dorsal_pack_core', packCoreGeo, matCore, false);
    packCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.61), backZ - 0.048 * S);
    trunk.upperTorsoHost.add(packCore);
    packCoreGeo.dispose();

    mountSurfaceDecal('dorsal_emblem_decal', packBody, decalEmblem, [0.068 * S, 0.068 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.072 * S], parent: trunk.upperTorsoHost
    });

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.074 * S, 0.008 * S, 2, 2.4, 0.72), 0.10);
    const finMesh = makeMesh('dorsal_fin_top', finGeo, matMetal);
    finMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.89), backZ - 0.008 * S);
    trunk.upperTorsoHost.add(finMesh);
    finGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const podGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.010 * S], [0.034 * S, 0.048 * S], [0.032 * S, 0.135 * S], [0.020 * S, 0.168 * S], [0, 0.175 * S]
        ], 14);
        const podMesh = makeMesh(`dorsal_pod_${side}`, podGeo, matMetal);
        podMesh.position.set(sgn * 0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.42), backZ - 0.010 * S);
        trunk.upperTorsoHost.add(podMesh);
        podGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.032 * S], [0.018 * S, 0.046 * S], [0, 0.046 * S]
        ], 12);
        const nozzleMesh = makeMesh(`dorsal_nozzle_${side}`, nozzleGeo, matTrim);
        nozzleMesh.position.set(sgn * 0.095 * S, trunk.toUpperTorsoY(L.torsoH * 0.34), backZ - 0.010 * S);
        trunk.upperTorsoHost.add(nozzleMesh);
        nozzleGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.082 * S, 0.014 * S], [0.076 * S, 0.036 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
    ], 18);
    const collarMesh = makeMesh('neck_collar_ring', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarClaspGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4);
    const collarClasp = makeMesh('neck_collar_clasp', collarClaspGeo, matCore, false);
    collarClasp.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), 0.076 * S);
    trunk.upperTorsoHost.add(collarClasp);
    collarClaspGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: '#10141C', scleraColor: '#181E28', pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        eyeObj.group.scale.set(1.18, 0.86, 1.0);
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 24, elevationDeg: -4,
            normalOffset: -L.rEye * 0.24, rollDeg: -sgn * 14
        });

        const nodePt = evalVinylHeadPoint(L.headH, sgn * 56, 16, 0.002 * S);
        const bioNodeGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0.003 * S], [0.008 * S, 0.009 * S], [0, 0.010 * S]
        ], 10);
        const bioNode = makeMesh(`cheek_node_${sgn > 0 ? 'l' : 'r'}`, bioNodeGeo, matCore, false);
        bioNode.position.set(nodePt[0], L.headH * 0.46 + nodePt[1], nodePt[2]);
        bioNode.rotation.z = -sgn * Math.PI * 0.5;
        trunk.headPivot.add(bioNode);
        bioNodeGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'eva_visor') {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.08, crownExpand: 1.10, sideExpand: 1.07, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 40, faceBotElevDeg: -34
        };
        const helmShellGeo = makeHelmetShell(L.headH, helmCfg);
        const helmShell = markNamedPart(makeMesh('eva_helmet_shell', helmShellGeo, matArmor));
        helmShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmShell);
        helmShellGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('eva_helmet_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.122 * S, 0.016 * S], [0.112 * S, 0.034 * S], [0, 0.034 * S]
        ], 20);
        const sealMesh = makeMesh('eva_helmet_collar', sealGeo, matMetal);
        sealMesh.position.set(0, 0.012 * S, 0);
        trunk.headPivot.add(sealMesh);
        sealGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, -78, 12, 0.026 * S);
        const lampGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.044 * S, 0.007 * S, 2, 2.4);
        const lampMesh = makeMesh('eva_helmet_lamp', lampGeo, matCore, false);
        lampMesh.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
        trunk.headPivot.add(lampMesh);
        lampGeo.dispose();
    } else {
        const earPt = evalVinylHeadPoint(L.headH, -88, 2, 0.006 * S);
        const commPodGeo = makeRoundedBox(0.026 * S, 0.048 * S, 0.038 * S, 0.008 * S, 2, 2.4);
        const commPod = markNamedPart(makeMesh('ear_comm_pod', commPodGeo, matMetal));
        commPod.position.set(earPt[0] - 0.008 * S, L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(commPod);
        commPodGeo.dispose();

        const antGeo = makeTaperedTube([
            [earPt[0] - 0.016 * S, L.headH * 0.46 + earPt[1] + 0.015 * S, earPt[2]],
            [earPt[0] - 0.026 * S, L.headH * 0.46 + earPt[1] + 0.095 * S, earPt[2] - 0.010 * S],
            [earPt[0] - 0.022 * S, L.headH * 0.46 + earPt[1] + 0.165 * S, earPt[2] - 0.018 * S]
        ], [0.006 * S, 0.004 * S, 0.003 * S], 10, 8);
        trunk.headPivot.add(makeMesh('ear_comm_ant', antGeo, matTrim));
        antGeo.dispose();

        const tipGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.005 * S], [0.009 * S, 0.014 * S], [0, 0.019 * S]
        ], 10);
        const tipMesh = makeMesh('ear_comm_tip', tipGeo, matCore, false);
        tipMesh.position.set(earPt[0] - 0.022 * S, L.headH * 0.46 + earPt[1] + 0.160 * S, earPt[2] - 0.018 * S);
        trunk.headPivot.add(tipMesh);
        tipGeo.dispose();

        if (headgearStyle === 'neural_circlet') {
            const bandPts = [];
            for (let i = 0; i <= 14; i++) {
                const az = -115 + (i / 14) * 230;
                const el = 24 + Math.cos((az * Math.PI) / 180) * 6;
                const pt = evalVinylHeadPoint(L.headH, az, el, 0.008 * S);
                bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.010 * S, 18, 8, { profile: 'strap', aspect: 0.55 });
            trunk.headPivot.add(markNamedPart(makeMesh('circlet_band', bandGeo, matMetal)));
            bandGeo.dispose();

            const gemPt = evalVinylHeadPoint(L.headH, 0, 30, 0.014 * S);
            const gemGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.016 * S, 0.007 * S, 2, 2.4, 0.85);
            const gemMesh = makeMesh('circlet_gem', gemGeo, matCore, false);
            gemMesh.position.set(gemPt[0], L.headH * 0.46 + gemPt[1], gemPt[2]);
            gemMesh.rotation.x = -0.35;
            trunk.headPivot.add(gemMesh);
            gemGeo.dispose();

            for (const sgn of [-1, 1]) {
                const tPt = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.014 * S);
                const tGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.026 * S, 0.006 * S, 2, 2.4);
                const tMesh = makeMesh(`circlet_node_${sgn > 0 ? 'l' : 'r'}`, tGeo, matArmor);
                tMesh.position.set(tPt[0], L.headH * 0.46 + tPt[1], tPt[2]);
                trunk.headPivot.add(tMesh);
                tGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.050 * S, rJoint: 0.042 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.40, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepBandGeo, matArmor));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matArmor));
        bracerGeo.dispose();

        const pipGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const pipMesh = makeMesh(`bracer_pip_${side}`, pipGeo, matCore, false);
        pipMesh.position.set(sgn * 0.044 * S, -L.lowerArmLen * 0.66, 0.012 * S);
        arm.lowerAttachFrame.add(pipMesh);
        pipGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matArmor);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.058 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matCore, false);
            pTrim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pTrim.rotation.z = -sgn * 0.42;
            pPivot.add(pTrim);
            pTrimGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.45, yEndFrac: 0.64, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_band_${side}`, thighBandGeo, matTrim));
        thighBandGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.062 * S, 0.028 * S, 0.012 * S, 2, 2.4, 0.88), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.024 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matTrim, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.06 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), backZ - 0.048 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.34), backZ - 0.010 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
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