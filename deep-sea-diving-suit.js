// Asset: deep_sea_diving_suit | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Mark V & Bathysphere deep sea diver with brass corselet, lead boots & dorsal rebreather
// Hybrid biped_humanoid skeleton (lite_11 / standard_15), hinged visor_pivot & circular PSI chest gauge

export const meta = {
    id: 'deep_sea_diving_suit',
    name: 'Deep Sea Diving Suit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'underwater_exploration'],
    sceneTags: ['character', 'diver', 'deep_sea', 'steampunk', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_brass', options: ['classic_brass', 'abyssal_navy', 'salvage_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mark_v_grille', options: ['mark_v_grille', 'bathysphere_dome', 'rebreather_open'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Mark V', values: { colorway: 'classic_brass', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'mark_v_grille', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Salvage', values: { colorway: 'salvage_orange', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'rebreather_open', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Trench Juggernaut', values: { colorway: 'abyssal_navy', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'bathysphere_dome', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Night', values: { colorway: 'abyssal_navy', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'bathysphere_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deck Diver', values: { colorway: 'classic_brass', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'rebreather_open', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_harpoon_gun', 'brass_diving_bell', 'sunken_treasure_chest', 'giant_abyssal_angler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_brass', 'abyssal_navy', 'salvage_orange'], 'classic_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mark_v_grille', 'bathysphere_dome', 'rebreather_open'], 'mark_v_grille');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_brass: {
            canvas: '#D9C9A8', rubber: '#3D454F', brass: '#D4A24C', leather: '#5A3A22',
            iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        abyssal_navy: {
            canvas: '#2B425E', rubber: '#222933', brass: '#C77A48', leather: '#3B2820',
            iron: '#303844', skin: '#F2C1A0', hair: '#232732', glass: '#7CE4F8', glow: '#00E5FF'
        },
        salvage_orange: {
            canvas: '#D96832', rubber: '#2E353E', brass: '#B8C4D0', leather: '#4A3525',
            iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', glass: '#9CE0F8', glow: '#FFB84D'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.050 * S,
        rEye: 0.0273 * S,
        rTank: 0.056 * S,
        rGauge: 0.042 * S,
        rPort: 0.054 * S,
        rBolt: 0.010 * S,
        rLamp: 0.036 * S
    });

    const matCanvas = makeMat('mat_diver_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_diver_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_diver_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matIron = makeMat('mat_diver_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_diver_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matSkin = makeMat('mat_diver_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_diver_hair', 'secondary_trim', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matGlass = makeMat('mat_diver_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_diver_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_diver_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F7F1E1';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, -Math.PI * 0.15, Math.PI * 0.35);
        ctx.stroke();
        ctx.strokeStyle = '#2A2F38';
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.66, cy + Math.sin(ang) * r * 0.66);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#2A2F38';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + r * 0.42, r * 0.9);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_diver_canvas) matByName.mat_diver_canvas.color.set(p.canvas);
        if (matByName.mat_diver_rubber) matByName.mat_diver_rubber.color.set(p.rubber);
        if (matByName.mat_diver_brass) matByName.mat_diver_brass.color.set(p.brass);
        if (matByName.mat_diver_iron) matByName.mat_diver_iron.color.set(p.iron);
        if (matByName.mat_diver_leather) matByName.mat_diver_leather.color.set(p.leather);
        if (matByName.mat_diver_glass) matByName.mat_diver_glass.color.set(p.glass);
        if (matByName.mat_diver_glow) {
            matByName.mat_diver_glow.color.set(g);
            setDayEmissive(matByName.mat_diver_glow, g, 0.28);
            setNightEmissive(matByName.mat_diver_glow, g, 1.6);
        }
        if (matByName.mat_diver_gauge_decal) {
            setDayEmissive(matByName.mat_diver_gauge_decal, '#FFF4D6', 0.05);
            setNightEmissive(matByName.mat_diver_gauge_decal, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_suit_wrap', pelvisGeo, matCanvas);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('suit_torso', torsoSpec.makeTorsoGeo(), matCanvas));
    trunk.torsoPivot.add(torsoMesh);

    const corseletGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.58, L.torsoH * 0.96, {
            isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
        }), 0.14
    );
    const corselet = markNamedPart(makeMesh('brass_corselet', corseletGeo, matBrass));
    corselet.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corselet);
    corseletGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.118 * S, 0], [0.124 * S, 0.018 * S], [0.112 * S, 0.042 * S],
        [0.098 * S, 0.056 * S], [0.068 * S, 0.056 * S], [0, 0.056 * S]
    ], 18);
    const collarFlange = markNamedPart(makeMesh('corselet_neck_ring', collarGeo, matBrass));
    collarFlange.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarFlange);
    collarGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.016 * S, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const bMesh = makeMesh(`collar_bolt_${i}`, boltGeo, matIron, false);
        bMesh.position.set(Math.sin(ang) * 0.106 * S, trunk.toUpperTorsoY(L.torsoH + 0.022 * S), Math.cos(ang) * 0.106 * S);
        trunk.upperTorsoHost.add(bMesh);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('weight_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('weight_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const weightGeo = makeRoundedBox(0.052 * S, 0.064 * S, 0.032 * S, 0.008 * S, 2, 2.3);
    const weightAngles = [-2.55, -1.78, -0.92, 0.92, 1.78, 2.55];
    for (let i = 0; i < weightAngles.length; i++) {
        const ang = weightAngles[i];
        const wPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, ang, 0.006 * S);
        const wMesh = makeMesh(`lead_weight_${i}`, weightGeo, matIron);
        wMesh.position.set(wPos[0], wPos[1], wPos[2]);
        wMesh.rotation.y = ang;
        trunk.torsoPivot.add(wMesh);
    }
    weightGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('salvage_harness_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const gaugeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.004 * S);
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.022 * S],
        [L.rGauge * 1.02, 0.032 * S], [0, 0.032 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('chest_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(gaugeAnchor[0], trunk.toUpperTorsoY(gaugeAnchor[1]), gaugeAnchor[2]);
    gaugeBody.rotation.y = 0.36;
    trunk.upperTorsoHost.add(gaugeBody);
    mountSurfaceDecal('chest_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });
    gaugeBodyGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.45, 0.010 * S);
    const sheathGeo = makeRoundedBox(0.044 * S, 0.145 * S, 0.042 * S, 0.010 * S, 2, 2.3);
    const sheathMesh = makeMesh('diver_knife_sheath', sheathGeo, matBrass);
    sheathMesh.position.set(pouchPos[0], pouchPos[1] - 0.04 * S, pouchPos[2]);
    sheathMesh.rotation.set(0.18, -1.45, 0.12);
    trunk.torsoPivot.add(sheathMesh);
    sheathGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.12 * S, 12), headgearStyle === 'rebreather_open' ? matSkin : matRubber);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('diver_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: glowHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const visorPivotPos = [0, L.headH * 0.46 + L.headH * 0.30, L.headRz * 1.05];
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotPos, {
        role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    });
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0] });

    if (headgearStyle === 'rebreather_open') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.07, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 32, faceBotElevDeg: -38
        });
        const hoodMesh = markNamedPart(makeMesh('dive_rubber_hood', hoodGeo, matRubber));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const goggleRimGeo = makeLatheProfile([
            [0.032 * S, 0], [0.044 * S, 0], [0.046 * S, 0.026 * S], [0.032 * S, 0.026 * S], [0.032 * S, 0]
        ], 14);
        goggleRimGeo.rotateX(Math.PI * 0.5);
        const goggleLensGeo = new THREE.CylinderGeometry(0.033 * S, 0.033 * S, 0.010 * S, 14);
        goggleLensGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const rim = makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, goggleRimGeo, matBrass);
            rim.position.set(sgn * 0.056 * S, 0.018 * S, 0.016 * S);
            rim.rotation.y = sgn * 0.16;
            visorOffset.add(rim);
            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, goggleLensGeo, matGlass, false);
            lens.position.set(sgn * 0.056 * S, 0.018 * S, 0.026 * S);
            lens.rotation.y = sgn * 0.16;
            visorOffset.add(lens);
        }
        const gBridge = makeMesh('goggle_bridge', makeRoundedBox(0.044 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.2), matLeather, false);
        gBridge.position.set(0, 0.020 * S, 0.024 * S);
        visorOffset.add(gBridge);
        goggleRimGeo.dispose();
        goggleLensGeo.dispose();
    } else {
        const helmCfg = {
            style: 'diving_helm',
            expand: headgearStyle === 'bathysphere_dome' ? 1.20 : 1.16,
            crownExpand: headgearStyle === 'bathysphere_dome' ? 1.22 : 1.16,
            sideExpand: headgearStyle === 'bathysphere_dome' ? 1.18 : 1.14,
            backExpand: 1.16,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 44,
            faceTopElevDeg: 32,
            faceBotElevDeg: -30
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('brass_diving_helmet', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorGlass = markNamedPart(makeMesh('helmet_porthole_glass', visorGeo, matGlass, false));
        visorGlass.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorGlass);
        visorGeo.dispose();

        const frontBezelPt = evalVinylHeadPoint(L.headH, 0, 2, 0.036 * S);
        const portBezelGeo = new THREE.TorusGeometry(0.116 * S, 0.015 * S, 10, 24);
        const portBezel = makeMesh('front_porthole_bezel', portBezelGeo, matBrass);
        portBezel.position.set(frontBezelPt[0], L.headH * 0.46 + frontBezelPt[1], frontBezelPt[2]);
        trunk.headPivot.add(portBezel);
        portBezelGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const nut = makeMesh(`porthole_nut_${i}`, boltGeo, matIron, false);
            nut.rotation.x = Math.PI * 0.5;
            nut.position.set(
                frontBezelPt[0] + Math.cos(ang) * 0.122 * S,
                L.headH * 0.46 + frontBezelPt[1] + Math.sin(ang) * 0.122 * S,
                frontBezelPt[2] + 0.010 * S
            );
            trunk.headPivot.add(nut);
        }

        const sidePortRimGeo = makeLatheProfile([
            [0, 0], [L.rPort * 1.15, 0], [L.rPort * 1.15, 0.022 * S], [L.rPort * 0.96, 0.028 * S], [0, 0.028 * S]
        ], 14);
        const sidePortLensGeo = new THREE.CylinderGeometry(L.rPort * 0.86, L.rPort * 0.86, 0.014 * S, 14);
        for (const sgn of [-1, 1]) {
            const spPt = evalVinylHeadPoint(L.headH, sgn * 84, 4, 0.024 * S);
            const spRim = makeMesh(`side_viewport_rim_${sgn > 0 ? 'l' : 'r'}`, sidePortRimGeo, matBrass);
            spRim.position.set(spPt[0], L.headH * 0.46 + spPt[1], spPt[2]);
            spRim.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(spRim);
            const spLens = makeMesh(`side_viewport_glass_${sgn > 0 ? 'l' : 'r'}`, sidePortLensGeo, matGlass, false);
            spLens.position.set(spPt[0] + sgn * 0.020 * S, L.headH * 0.46 + spPt[1], spPt[2]);
            spLens.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(spLens);
        }
        sidePortRimGeo.dispose();
        sidePortLensGeo.dispose();

        if (headgearStyle === 'mark_v_grille') {
            const vBarGeo = makeTaperedTube([
                [0, 0.01 * S, 0.035 * S], [0, -0.105 * S, 0.068 * S], [0, -0.22 * S, 0.032 * S]
            ], 0.008 * S, 10, 6);
            visorOffset.add(makeMesh('porthole_grille_v', vBarGeo, matBrass));
            vBarGeo.dispose();

            const hBarGeo = makeTaperedTube([
                [-0.11 * S, -0.105 * S, 0.032 * S], [0, -0.105 * S, 0.070 * S], [0.11 * S, -0.105 * S, 0.032 * S]
            ], 0.008 * S, 10, 6);
            visorOffset.add(makeMesh('porthole_grille_h', hBarGeo, matBrass));
            hBarGeo.dispose();

            const valveGeo = makeLatheProfile([
                [0, 0], [0.028 * S, 0], [0.022 * S, 0.028 * S], [0.036 * S, 0.036 * S],
                [0.036 * S, 0.048 * S], [0, 0.048 * S]
            ], 12);
            const crownPt = evalVinylHeadPoint(L.headH, 0, 86, 0.028 * S);
            const valveMesh = makeMesh('helmet_exhaust_valve', valveGeo, matIron);
            valveMesh.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
            trunk.headPivot.add(valveMesh);
            valveGeo.dispose();
        } else {
            const browShieldGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(0.22 * S, 0.075 * S, 0.018 * S, 3.8 / S, 1.2 / S, { oval: 0.4 }), 0.14
            );
            const browShield = makeMesh('bathysphere_brow_guard', browShieldGeo, matIron);
            browShield.position.set(0, 0.018 * S, 0.036 * S);
            browShield.rotation.x = -0.35;
            visorOffset.add(browShield);
            browShieldGeo.dispose();

            const lampPt = evalVinylHeadPoint(L.headH, 0, 64, 0.042 * S);
            const lampBodyGeo = makeLatheProfile([
                [0, 0], [L.rLamp * 0.92, 0], [L.rLamp * 1.15, 0.045 * S], [L.rLamp * 1.15, 0.065 * S], [0, 0.065 * S]
            ], 14);
            lampBodyGeo.rotateX(Math.PI * 0.5);
            const lampBody = markNamedPart(makeMesh('helmet_floodlight_housing', lampBodyGeo, matIron));
            lampBody.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2]);
            trunk.headPivot.add(lampBody);
            lampBodyGeo.dispose();

            const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.92, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
            lampLensGeo.rotateX(Math.PI * 0.5);
            const lampLens = makeMesh('helmet_floodlight_lens', lampLensGeo, matGlow, false);
            lampLens.position.set(lampPt[0], L.headH * 0.46 + lampPt[1], lampPt[2] + 0.058 * S);
            trunk.headPivot.add(lampLens);
            lampLensGeo.dispose();
        }
    }

    const packZ = -(L.torsoD * 0.5 + 0.068 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.52);
    const backPlateGeo = makeRoundedBox(0.24 * S, 0.28 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const backPlate = markNamedPart(makeMesh('rebreather_backplate', backPlateGeo, matIron));
    backPlate.position.set(0, packY, packZ + 0.048 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.012 * S], [L.rTank, 0.044 * S],
        [L.rTank, 0.28 * S], [L.rTank * 0.74, 0.315 * S],
        [L.rTank * 0.28, 0.335 * S], [L.rTank * 0.28, 0.365 * S], [0, 0.365 * S]
    ], 16);
    const tankOffsets = pauldronsTier === 1 ? [0] : [-0.072 * S, 0.072 * S];
    for (let i = 0; i < tankOffsets.length; i++) {
        const tx = tankOffsets[i];
        const tMesh = markNamedPart(makeMesh(`rebreather_tank_${i}`, tankGeo, matBrass));
        tMesh.position.set(tx, packY - 0.165 * S, packZ - 0.018 * S);
        trunk.upperTorsoHost.add(tMesh);

        const bandGeo = new THREE.CylinderGeometry(L.rTank * 1.06, L.rTank * 1.06, 0.022 * S, 14);
        for (const by of [-0.08 * S, 0.06 * S]) {
            const band = makeMesh(`tank_band_${i}_${by > 0 ? 'top' : 'bot'}`, bandGeo, matIron, false);
            band.position.set(tx, packY + by, packZ - 0.018 * S);
            trunk.upperTorsoHost.add(band);
        }
        bandGeo.dispose();
    }
    tankGeo.dispose();

    if (pauldronsTier >= 2) {
        makeStrutBetween('rebreather_manifold_bar',
            [-0.072 * S, packY + 0.19 * S, packZ - 0.018 * S],
            [0.072 * S, packY + 0.19 * S, packZ - 0.018 * S],
            0.014 * S, matIron, { parent: trunk.upperTorsoHost, embed: 0.012 * S }
        );
        const valveWheelGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
        const valveWheel = makeMesh('rebreather_valve_wheel', valveWheelGeo, matGlow);
        valveWheel.position.set(0, packY + 0.19 * S, packZ - 0.044 * S);
        trunk.upperTorsoHost.add(valveWheel);
        valveWheelGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const beaconGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.056 * S, 12);
        const beacon = makeMesh('rescue_depth_beacon', beaconGeo, matGlow, false);
        beacon.position.set(0, packY + 0.235 * S, packZ - 0.018 * S);
        trunk.upperTorsoHost.add(beacon);
        beaconGeo.dispose();
    }

    const hoseGeo = makeTaperedTube([
        [-0.052 * S, packY + 0.18 * S, packZ - 0.010 * S],
        [-0.125 * S, trunk.toUpperTorsoY(L.torsoH + 0.05 * S), -0.08 * S],
        [-0.110 * S, trunk.toUpperTorsoY(L.torsoH + 0.03 * S), 0.03 * S],
        [-0.082 * S, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), 0.05 * S]
    ], 0.017 * S, 16, 10);
    trunk.upperTorsoHost.add(makeMesh('air_supply_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCanvas, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_seal_cuff_${side}`, cuffGeo, matBrass));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.14
            );
            const pMesh = makeMesh(`shoulder_pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.85, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.2);
                const trimMesh = makeMesh(`pauldron_rib_${side}`, trimGeo, matIron, false);
                trimMesh.position.set(sgn * (pW * 0.38), 0.042 * S, 0);
                trimMesh.rotation.z = -sgn * 0.35;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCanvas, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legLimits = { x: [-26, 26], y: [-15, 15], z: [-18, 18] };
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: legLimits });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_reinforcement_${side}`, kneeGeo, matRubber));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRubber, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    boltGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packZ - 0.06 * S], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear', 'wings'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['tool', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_diver_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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