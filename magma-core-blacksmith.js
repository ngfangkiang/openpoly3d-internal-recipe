// Asset: magma_core_blacksmith | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Magma-Core Blacksmith with Heavy Leather Apron, Chest Crucible & Articulated Bellows Pack

export const meta = {
    id: 'magma_core_blacksmith',
    name: 'Magma-Core Blacksmith with Apron & Bellows Pack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'craftsman_npc'],
    sceneTags: ['character', 'blacksmith', 'dwarf', 'magma', 'forge', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_forge', options: ['molten_forge', 'obsidian_smith', 'brass_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.0, max: 1.28, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'forge_goggles', options: ['forge_goggles', 'welding_helm', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Forgesmith', values: { colorway: 'molten_forge', accentColor: '', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'forge_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Smith', values: { colorway: 'brass_foundry', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Crucible', values: { colorway: 'molten_forge', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'welding_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ember Overdrive', values: { colorway: 'obsidian_smith', accentColor: '#FF5E1A', buildWidth: 1.2, pauldronsTier: 2, headgearStyle: 'welding_helm', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Foundry Foreman', values: { colorway: 'brass_foundry', accentColor: '#FFB300', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'forge_goggles', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['magma_runed_forge_hammer', 'obsidian_anvil_workbench', 'ember_crucible_bellows', 'dwarven_foundry_hearth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_forge', 'obsidian_smith', 'brass_foundry'], 'molten_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.28, 1.16);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['forge_goggles', 'welding_helm', 'bare_head'], 'forge_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        molten_forge: {
            tunic: '#3A3F4A', apron: '#6B3A24', iron: '#3A414A', brass: '#D4A24C',
            wood: '#8C5A32', skin: '#EAB492', hair: '#3B261D', magma: '#FF6B1A', glass: '#FFB84D'
        },
        obsidian_smith: {
            tunic: '#272B35', apron: '#3D2620', iron: '#282C34', brass: '#C48A3B',
            wood: '#5C3820', skin: '#DDA382', hair: '#252932', magma: '#FF4500', glass: '#FF7B3B'
        },
        brass_foundry: {
            tunic: '#4A413B', apron: '#7C4828', iron: '#4B525E', brass: '#E2B85C',
            wood: '#9C6B3F', skin: '#F0C09E', hair: '#5A3524', magma: '#FFA826', glass: '#FFD166'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.molten_forge;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.102 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.048 * S,
        rTank: 0.095 * S, tankH: 0.26 * S, rCore: 0.046 * S, rGoggle: 0.044 * S
    });

    const matSkin = makeMat('mat_smith_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_smith_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_smith_apron', 'secondary_trim', { color: pal.apron, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_smith_iron', 'primary_surface', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_smith_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_smith_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matHair = makeMat('mat_smith_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_smith_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.76, depthWrite: false });
    const matMagma = makeMat('mat_smith_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.65,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    const gaugeDecalMat = makeCanvasDecal('mat_bellows_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#FFF5E1';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#D93B2B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, -Math.PI * 0.35, Math.PI * 0.25);
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#2B2F36';
            ctx.lineWidth = w * 0.025;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF5E1A';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    const apronEmblemMat = makeCanvasDecal('mat_apron_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        ctx.fillStyle = '#D4A24C';
        ctx.strokeStyle = '#3A2216';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.34);
        ctx.lineTo(w * 0.82, h * 0.34);
        ctx.lineTo(w * 0.70, h * 0.52);
        ctx.lineTo(w * 0.62, h * 0.52);
        ctx.lineTo(w * 0.66, h * 0.72);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.lineTo(w * 0.22, h * 0.78);
        ctx.lineTo(w * 0.34, h * 0.72);
        ctx.lineTo(w * 0.38, h * 0.52);
        ctx.lineTo(w * 0.30, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FF6B1A';
        ctx.beginPath();
        ctx.arc(cx, h * 0.22, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_forge;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_smith_skin) matByName.mat_smith_skin.color.set(p.skin);
        if (matByName.mat_smith_tunic) matByName.mat_smith_tunic.color.set(p.tunic);
        if (matByName.mat_smith_apron) matByName.mat_smith_apron.color.set(p.apron);
        if (matByName.mat_smith_iron) matByName.mat_smith_iron.color.set(p.iron);
        if (matByName.mat_smith_brass) matByName.mat_smith_brass.color.set(p.brass);
        if (matByName.mat_smith_wood) matByName.mat_smith_wood.color.set(p.wood);
        if (matByName.mat_smith_hair) matByName.mat_smith_hair.color.set(p.hair);
        if (matByName.mat_smith_glass) matByName.mat_smith_glass.color.set(p.glass);
        if (matByName.mat_smith_magma) {
            matByName.mat_smith_magma.color.set(mHex);
            setDayEmissive(matByName.mat_smith_magma, mHex, 0.65);
            setNightEmissive(matByName.mat_smith_magma, mHex, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('smith_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const apronBibGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.020 * S, openFrontDeg: 0
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('smith_apron_bib', apronBibGeo, matApron)));
    apronBibGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('smith_tool_belt', beltGeo, matIron)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('smith_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const apronPivot = makeBonePivot('apron_pivot', trunk.hipsPivot, [0, 0.06 * S, pelvisD * 0.5 + 0.022 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-28, 16], z: [-10, 10] }
    });
    const apronSkirtGeo = makeSubdividedSheet(pelvisW * 0.84, 0.34 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
        curveZ: 0.018 * S, wrapCurvX: 1.45, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
    });
    const apronRig = bindAutoSkinByAxis('smith_apron_skirt', apronSkirtGeo, matApron, {
        boneCount: 2, bonePrefix: 'apron_hem', axis: 'y', invert: true, parent: apronPivot
    });
    apronSkirtGeo.dispose();
    if (apronRig && apronRig.mesh) {
        markNamedPart(apronRig.mesh);
        for (const b of apronRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', axes: ['x'], limitsDeg: { x: [-22, 14] } });
        }
        mountSurfaceDecal('apron_anvil_emblem', apronRig.mesh, apronEmblemMat, [0.11 * S, 0.11 * S], {
            face: '+z', surfaceOffset: 0.005, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: apronPivot
        });
    }

    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.004 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), chestFrontPos[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rCore * 1.38, -0.012 * S], [L.rCore * 1.44, 0.010 * S],
        [L.rCore * 1.15, 0.024 * S], [L.rCore * 0.85, 0.018 * S], [0, 0.012 * S]
    ], 16);
    const bezelMesh = markNamedPart(makeMesh('chest_crucible_bezel', bezelGeo, matIron));
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const coreOrbGeo = makeSmoothBlob(L.rCore * 0.88, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleZ: 0.62, seed: 17 });
    const coreOrb = markNamedPart(makeMesh('chest_magma_core', coreOrbGeo, matMagma, false));
    coreOrb.position.set(0, 0, 0.016 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const clawGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.022 * S, 0.005 * S, 2, 2.4);
        const claw = makeMesh(`crucible_claw_${i}`, clawGeo, matBrass);
        claw.position.set(Math.cos(ang) * L.rCore * 1.12, Math.sin(ang) * L.rCore * 1.12, 0.018 * S);
        claw.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(claw);
        clawGeo.dispose();
    }

    const harnessGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.58, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.038 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('smith_bandolier_strap', harnessGeo, matApron));
    harnessGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.42, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_tool_pouch_r', pouchGeo, matApron);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = -0.35;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flaskPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.44, 0.020 * S);
    const flaskGeo = makeLatheProfile([
        [0, -0.052 * S], [0.028 * S, -0.052 * S], [0.034 * S, -0.015 * S],
        [0.030 * S, 0.028 * S], [0.014 * S, 0.046 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const flaskMesh = makeMesh('hip_quench_flask_l', flaskGeo, matBrass);
    flaskMesh.position.set(flaskPos[0], flaskPos[1], flaskPos[2]);
    flaskMesh.rotation.z = 0.22;
    trunk.torsoPivot.add(flaskMesh);
    flaskGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.022 * S);
    const packBaseY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const tankGeo = makeLatheProfile([
        [0, -L.tankH * 0.5], [L.rTank * 0.88, -L.tankH * 0.5], [L.rTank, -L.tankH * 0.36],
        [L.rTank * 1.04, 0], [L.rTank, L.tankH * 0.36], [L.rTank * 0.82, L.tankH * 0.5], [0, L.tankH * 0.5]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('bellows_magma_tank', tankGeo, matIron));
    tankMesh.position.set(0, packBaseY, backZ - L.rTank * 0.85);
    trunk.upperTorsoHost.add(tankMesh);
    tankGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bracketGeo = makeRoundedBox(0.036 * S, 0.16 * S, 0.068 * S, 0.008 * S, 2, 2.4);
        const bracket = makeMesh(`pack_mount_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
        bracket.position.set(sgn * 0.068 * S, packBaseY, backZ - 0.012 * S);
        trunk.upperTorsoHost.add(bracket);
        bracketGeo.dispose();
    }

    const slitGeo = makeRoundedBox(0.034 * S, L.tankH * 0.56, 0.026 * S, 0.008 * S, 2, 2.4);
    const slitMesh = makeMesh('tank_magma_slit', slitGeo, matMagma, false);
    slitMesh.position.set(0, packBaseY, backZ - L.rTank * 1.78);
    trunk.upperTorsoHost.add(slitMesh);
    slitGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([
        [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.046 * S, 0.014 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const gaugeCap = makeMesh('bellows_pressure_gauge', gaugeCapGeo, matBrass);
    gaugeCap.rotation.x = -Math.PI * 0.5;
    gaugeCap.position.set(0.064 * S, packBaseY + L.tankH * 0.24, backZ - L.rTank * 1.66);
    trunk.upperTorsoHost.add(gaugeCap);
    gaugeCapGeo.dispose();
    mountSurfaceDecal('bellows_gauge_face', gaugeCap, gaugeDecalMat, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: gaugeCap
    });

    const chimneyPts = [
        [-0.048 * S, packBaseY + L.tankH * 0.40, backZ - L.rTank * 0.85],
        [-0.056 * S, packBaseY + L.tankH * 0.72, backZ - L.rTank * 0.92],
        [-0.088 * S, packBaseY + L.tankH * 0.96, backZ - L.rTank * 1.15]
    ];
    const chimneyGeo = makeTaperedTube(chimneyPts, [0.032 * S, 0.028 * S, 0.036 * S], 10, 12);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('bellows_chimney_pipe', chimneyGeo, matIron)));
    chimneyGeo.dispose();

    const chimneyCapGeo = makeLatheProfile([
        [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.048 * S, 0.006 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const chimneyCap = makeMesh('bellows_chimney_rim', chimneyCapGeo, matBrass);
    chimneyCap.position.set(-0.088 * S, packBaseY + L.tankH * 0.96, backZ - L.rTank * 1.15);
    chimneyCap.rotation.x = -0.35;
    trunk.upperTorsoHost.add(chimneyCap);
    chimneyCapGeo.dispose();

    const nozzlePts = [
        [0.072 * S, packBaseY - 0.03 * S, backZ - L.rTank * 1.35],
        [0.036 * S, packBaseY - 0.04 * S, backZ - L.rTank * 1.12],
        [0.0, packBaseY - 0.02 * S, backZ - L.rTank * 0.85]
    ];
    const nozzleGeo = makeTaperedTube(nozzlePts, [0.022 * S, 0.018 * S, 0.024 * S], 8, 10);
    trunk.upperTorsoHost.add(makeMesh('bellows_air_nozzle', nozzleGeo, matBrass));
    nozzleGeo.dispose();

    const bellowsBaseGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.16 * S, 0.007 * S, 2, 2.4, 0.82);
    const bellowsBase = makeMesh('bellows_lower_paddle', bellowsBaseGeo, matWood);
    bellowsBase.position.set(0.082 * S, packBaseY - 0.075 * S, backZ - L.rTank * 1.38);
    bellowsBase.rotation.set(0.32, 0.25, -0.18);
    trunk.upperTorsoHost.add(bellowsBase);
    bellowsBaseGeo.dispose();

    const bellowsPivot = makeBonePivot('bellows_pivot', trunk.upperTorsoHost, [0.072 * S, packBaseY - 0.035 * S, backZ - L.rTank * 1.05], {
        role: 'bellows_pump', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 12] }
    });
    const bellowsChamberGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.052 * S, 0.022 * S], [0.040 * S, 0.042 * S],
        [0.050 * S, 0.062 * S], [0.038 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const bellowsChamber = markNamedPart(makeMesh('bellows_leather_chamber', bellowsChamberGeo, matApron));
    bellowsChamber.position.set(0.012 * S, -0.042 * S, -0.058 * S);
    bellowsChamber.rotation.x = 0.28;
    bellowsPivot.add(bellowsChamber);
    bellowsChamberGeo.dispose();

    const bellowsTopGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.17 * S, 0.007 * S, 2, 2.4, 0.82);
    const bellowsTop = markNamedPart(makeMesh('bellows_upper_paddle', bellowsTopGeo, matWood));
    bellowsTop.position.set(0.012 * S, 0.036 * S, -0.064 * S);
    bellowsTop.rotation.set(0.45, 0.18, -0.14);
    bellowsPivot.add(bellowsTop);
    bellowsTopGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('smith_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: magmaHex, pupilShape: 'round',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 12, 0.012 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.014 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 36, 10, 0.010 * S);
        const browGeo = makeTaperedTube([b0, b1, b2], [0.016 * S, 0.018 * S, 0.010 * S], 8, 8);
        const browMesh = makeMesh(`smith_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const beardMainGeo = makeRoundedBox(0.24 * S, 0.17 * S, 0.15 * S, 0.056 * S, 2, 2.35, 0.72);
    const beardMain = markNamedPart(makeMesh('smith_beard_main', beardMainGeo, matHair));
    beardMain.position.set(0, L.headH * 0.18, L.headRz * 0.68);
    trunk.headPivot.add(beardMain);
    beardMainGeo.dispose();

    for (const sgn of [-1, 1]) {
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.016 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 24, -26, 0.022 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 44, -34, 0.018 * S);
        const stacheGeo = makeTaperedTube([m0, m1, m2], [0.022 * S, 0.024 * S, 0.012 * S], 8, 8);
        const stacheMesh = makeMesh(`smith_mustache_${sgn > 0 ? 'l' : 'r'}`, stacheGeo, matHair);
        stacheMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(stacheMesh);
        stacheGeo.dispose();
    }

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, L.headH * 0.11, L.headRz * 0.76], {
        role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-24, 24], z: [-18, 18] }
    });
    const braidRig = makeSkinnedTube('smith_beard_braid', [
        [0, 0, 0], [0, -0.07 * S, 0.016 * S], [0, -0.14 * S, 0.022 * S]
    ], [0.044 * S, 0.036 * S, 0.020 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, tubularSeg: 10, radialSeg: 10
    });
    if (braidRig && braidRig.tipBone) {
        for (const b of braidRig.bones) {
            registerJoint(b, { role: 'hair_chain', kind: 'skinned_bone', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-15, 15] } });
        }
        const claspGeo = makeLatheProfile([
            [0, -0.016 * S], [0.034 * S, -0.016 * S], [0.038 * S, 0], [0.034 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const claspMesh = makeMesh('beard_brass_clasp', claspGeo, matBrass);
        claspMesh.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.024 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(claspMesh);
        claspGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    if (headgearStyle === 'welding_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.13, faceOpenHalfWDeg: 52, faceTopElevDeg: 26,
            faceBotElevDeg: -26, chinGuard: false, browPeak: 0.018 * S, browOverhang: 0.022 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('smith_welding_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const vOrigin = [0, 0.038 * S, 0.024 * S];
        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [vOrigin[0], L.headH * 0.46 + vOrigin[1], vOrigin[2]], {
            role: 'visor_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-75, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: vOrigin });
        const visorMesh = markNamedPart(makeMesh('smith_welding_visor', visorGeo, matGlass, false));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const boltGeo = makeLatheProfile([
                [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
            ], 10);
            const bolt = makeMesh(`visor_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sgn * (L.headRx * 1.14), 0, 0);
            visorPivot.add(bolt);
            boltGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const strapPts = [];
        for (let i = 0; i < 12; i++) {
            const az = (i / 12) * 360 - 180;
            strapPts.push(evalVinylHeadPoint(L.headH, az, 28, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(strapPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        const bandMesh = makeMesh('smith_headband', bandGeo, matApron);
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        if (headgearStyle === 'forge_goggles') {
            for (const sgn of [-1, 1]) {
                const gPos = evalVinylHeadPoint(L.headH, sgn * 22, 30, 0.026 * S);
                const gFrameGeo = makeLatheProfile([
                    [0, -0.014 * S], [L.rGoggle, -0.014 * S], [L.rGoggle * 1.05, 0.018 * S],
                    [L.rGoggle * 0.84, 0.022 * S], [0, 0.014 * S]
                ], 14);
                const gFrame = markNamedPart(makeMesh(`forge_goggle_rim_${sgn > 0 ? 'l' : 'r'}`, gFrameGeo, matBrass));
                gFrame.position.set(gPos[0], L.headH * 0.46 + gPos[1], gPos[2]);
                gFrame.rotation.set(Math.PI * 0.34, sgn * 0.32, 0);
                trunk.headPivot.add(gFrame);
                gFrameGeo.dispose();

                const gLensGeo = new THREE.CylinderGeometry(L.rGoggle * 0.80, L.rGoggle * 0.80, 0.010 * S, 12);
                const gLens = makeMesh(`forge_goggle_lens_${sgn > 0 ? 'l' : 'r'}`, gLensGeo, matGlass, false);
                gLens.position.set(0, 0.016 * S, 0);
                gFrame.add(gLens);
                gLensGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.010 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.94, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`forge_gauntlet_${side}`, bracerGeo, matApron)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matApron, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8);
            const stud = makeMesh(`pauldron_rivet_${side}`, studGeo, matBrass);
            stud.position.set(sgn * (pW * 0.42), 0.044 * S, 0.024 * S);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.11 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.11 * S), { oval: 0.75 }), 0.12);
                const subPlate = makeMesh(`pauldron_crest_${side}`, subGeo, matBrass);
                subPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
                subPlate.position.set(sgn * (pW * 0.24), 0.052 * S, 0);
                pPivot.add(subPlate);
                subGeo.dispose();

                const ventGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.048 * S, 0.004 * S, 2, 2.4);
                const ventMesh = makeMesh(`pauldron_magma_vent_${side}`, ventGeo, matMagma, false);
                ventMesh.position.set(sgn * (pW * 0.34), 0.064 * S, 0);
                pPivot.add(ventMesh);
                ventGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matApron, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - L.rTank * 1.85], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0.02 * S], [0, 0, 0.15], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [-0.088 * S, packBaseY + L.tankH * 1.02, backZ - L.rTank * 1.18], [-0.35, 0, 0], {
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