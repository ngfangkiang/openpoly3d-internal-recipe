// Asset: mecha_pilot_cadet | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi mecha-pilot cadet with multi-point flight-suit harness, spine life-support thrusters & articulated visor/pauldrons
// Rig: biped_humanoid (lite_11 / standard_15) + core_pivot, thruster_l/r_pivot, visor_pivot, pauldron_l/r_pivot

export const meta = {
    id: 'mecha_pilot_cadet',
    name: 'Mecha-Pilot Cadet with Flight-Suit Harness',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'cockpit_pilot'],
    sceneTags: ['character', 'mecha_pilot', 'scifi', 'flight_suit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'cobalt_ace', 'crimson_striker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_pilot_helm', options: ['open_pilot_helm', 'sealed_eva_helm', 'headset_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Cadet',
            values: { colorway: 'vanguard_white', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'open_pilot_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Deck Trainee',
            values: { colorway: 'vanguard_white', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'headset_only', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy EVA Ace',
            values: { colorway: 'crimson_striker', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'sealed_eva_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Orbital Sortie',
            values: { colorway: 'cobalt_ace', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'sealed_eva_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Light Interceptor',
            values: { colorway: 'cobalt_ace', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'open_pilot_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mecha_cockpit_seat', 'pilot_sidearm_pistol', 'orbital_drop_jetpack', 'vanguard_assault_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'cobalt_ace', 'crimson_striker'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_pilot_helm', 'sealed_eva_helm', 'headset_only'], 'open_pilot_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        vanguard_white: {
            suit: '#E6ECF2', under: '#2D3645', harness: '#C93B4B', metal: '#B8C4D0',
            skin: '#F4C6A8', hair: '#2A3140', visor: '#58C4E8', core: '#00E5FF', blush: '#FF8A80'
        },
        cobalt_ace: {
            suit: '#2F6FD6', under: '#222A38', harness: '#E2A63B', metal: '#C4CED8',
            skin: '#F2C1A0', hair: '#3B2820', visor: '#7BD8F8', core: '#00E5FF', blush: '#FF8A80'
        },
        crimson_striker: {
            suit: '#C93B4B', under: '#252A34', harness: '#E8EDF2', metal: '#D4A24C',
            skin: '#E8BCA0', hair: '#232732', visor: '#FFB668', core: '#FF9E2C', blush: '#FF8A80'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const coreHex = resolveHex(accentColor, pal.core);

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
        packW: 0.21 * S * buildWidth,
        packH: 0.26 * S,
        packD: 0.11 * S
    });

    const matSuit = makeMat('mat_pilot_suit', 'primary_surface', {
        color: pal.suit, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines'
    });
    const matUnder = makeMat('mat_pilot_under', 'secondary_trim', {
        color: pal.under, roughness: 0.68, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matHarness = makeMat('mat_pilot_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_pilot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_pilot_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_pilot_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.52, metalness: 0.01
    });
    const matHair = makeMat('mat_pilot_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_pilot_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.62, depthWrite: false, renderOrder: 6
    });
    const matCore = makeMat('mat_pilot_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matCoreDial = makeCanvasDecal('mat_pilot_core_dial', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#141B26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, -Math.PI * 0.8, Math.PI * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#E6F7FF';
        ctx.font = `bold ${Math.round(w * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.10,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matPackBadge = makeCanvasDecal('mat_pilot_pack_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.harness;
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CADET-07', w * 0.5, h * 0.52, w * 0.86);
        ctx.fillStyle = coreHex;
        ctx.fillRect(w * 0.16, h * 0.74, w * 0.68, h * 0.08);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.34, metalness: 0.12
    });

    const matWristHud = makeCanvasDecal('mat_pilot_wrist_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = coreHex;
        ctx.fillRect(22, h * 0.32, w * 0.48, h * 0.12);
        ctx.fillRect(22, h * 0.54, w * 0.62, h * 0.10);
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillStyle = '#E8FAFF';
        ctx.fillText('SYNC 98%', 22, h * 0.84, w - 40);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_pilot_suit) matByName.mat_pilot_suit.color.set(p.suit);
        if (matByName.mat_pilot_under) matByName.mat_pilot_under.color.set(p.under);
        if (matByName.mat_pilot_harness) matByName.mat_pilot_harness.color.set(p.harness);
        if (matByName.mat_pilot_metal) matByName.mat_pilot_metal.color.set(p.metal);
        if (matByName.mat_pilot_skin) matByName.mat_pilot_skin.color.set(p.skin);
        if (matByName.mat_pilot_hair) matByName.mat_pilot_hair.color.set(p.hair);
        if (matByName.mat_pilot_visor) matByName.mat_pilot_visor.color.set(p.visor);
        if (matByName.mat_pilot_core) {
            matByName.mat_pilot_core.color.set(c);
            setDayEmissive(matByName.mat_pilot_core, c, 0.28);
            setNightEmissive(matByName.mat_pilot_core, c, 1.35);
        }
        if (matByName.mat_pilot_core_dial) {
            setDayEmissive(matByName.mat_pilot_core_dial, c, 0.20);
            setNightEmissive(matByName.mat_pilot_core_dial, c, 0.95);
        }
        if (matByName.mat_pilot_wrist_hud) {
            setDayEmissive(matByName.mat_pilot_wrist_hud, c, 0.30);
            setNightEmissive(matByName.mat_pilot_wrist_hud, c, 1.10);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const rLegTop = 0.068 * S;
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + rLegTop * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('flight_suit_jacket', jacketGeo, matSuit)));
    jacketGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    }), 0.10);
    const chestPlate = markNamedPart(makeMesh('chest_harness_plate', chestPlateGeo, matSuit));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('flight_waist_belt', beltGeo, matHarness)));
    beltGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_core', buckleCoreGeo, matCore, false);
    buckleCore.position.set(bucklePt[0], bucklePt[1], bucklePt[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    // Multi-point flight-suit harness straps + quick-release clasps
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const startPt = torsoSpec.evalOuterSurfaceAt(0.11 * S, sgn * 0.34, 0.006 * S);
        const endPt = torsoSpec.evalOuterSurfaceAt(0.14 * S, Math.PI - sgn * 0.42, 0.006 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, startPt, endPt, {
            mode: 'over_shoulder', clearance: 0.010 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
        });
        trunk.torsoPivot.add(makeMesh(`harness_strap_${side}`, strapGeo, matHarness));
        strapGeo.dispose();

        const claspPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, sgn * 0.42, 0.012 * S);
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.5), 0.12);
        const clasp = makeMesh(`harness_clasp_${side}`, claspGeo, matMetal);
        clasp.position.set(claspPt[0], claspPt[1], claspPt[2]);
        clasp.rotation.y = sgn * 0.36;
        trunk.torsoPivot.add(clasp);
        claspGeo.dispose();
    }

    // Hero Asymmetry 1: diagonal telemetry strap + left hip data pouch
    const diagStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0.46, 0.008 * S);
    const diagEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.82, 0.008 * S);
    const diagStrapGeo = makeTorsoConformedStrap(torsoSpec, diagStart, diagEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.024 * S, strapThick: 0.008 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('harness_cross_strap', diagStrapGeo, matUnder));
    diagStrapGeo.dispose();

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('belt_pouch_l', pouchGeo, matUnder);
    pouchMesh.position.set(pouchPt[0], pouchPt[1], pouchPt[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.076 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matHarness);
    pouchFlap.position.set(pouchPt[0], pouchPt[1] + 0.032 * S, pouchPt[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    // Chest neural-sync telemetry core (`core_pivot`)
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.69, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const rCore = 0.036 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, 0], [rCore * 1.18, 0], [rCore * 1.18, 0.010 * S],
        [rCore * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('core_bezel', coreBezelGeo, matMetal));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.006 * S], [rCore * 0.84, 0.006 * S], [rCore * 0.78, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const coreLens = makeMesh('core_lens', coreLensGeo, matCore, false);
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    mountSurfaceDecal('core_decal', coreLens, matCoreDial, [rCore * 1.42, rCore * 1.42], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Sculpted flight-suit neck collar + neck bridge
    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.10, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.098 * S, 0.018 * S],
        [0.088 * S, 0.044 * S], [0.064 * S, 0.048 * S], [0, 0.040 * S]
    ], 18);
    const neckCollar = markNamedPart(makeMesh('flight_neck_collar', collarGeo, matUnder));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    // Back-View Focal Anchor: Life-support spine pack + dual vectored micro-thrusters + O2 hose
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const spinePackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4, 0.92), 0.10);
    const spinePack = markNamedPart(makeMesh('spine_pack_body', spinePackGeo, matSuit));
    spinePack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(spinePack);
    spinePackGeo.dispose();

    const intakeGeo = makeRecessedPanel(L.packW * 0.66, L.packH * 0.36, 0.024 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const spineIntake = makeMesh('spine_pack_intake', intakeGeo, matUnder);
    spineIntake.position.set(0, packY + L.packH * 0.22, packZ - L.packD * 0.48);
    trunk.upperTorsoHost.add(spineIntake);
    intakeGeo.dispose();

    mountSurfaceDecal('spine_pack_decal', spinePack, matPackBadge, [L.packW * 0.64, L.packH * 0.34], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -L.packH * 0.20], conformToSurface: 'auto'
    });

    // Asymmetric oxygen feed hose from right side of spine pack into right chest harness port
    const hoseStart = [-L.packW * 0.44, trunk.toUpperTorsoY(L.torsoH * 0.72), packZ + 0.01 * S];
    const hoseMid1 = [-(L.torsoW * 0.54 + 0.02 * S), trunk.toUpperTorsoY(L.torsoH * 0.62), -0.02 * S];
    const hoseEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, -0.52, 0.006 * S);
    const hoseGeo = makeTaperedTube([
        hoseStart,
        hoseMid1,
        [hoseEnd[0], trunk.toUpperTorsoY(hoseEnd[1]), hoseEnd[2]]
    ], 0.014 * S, 14, 8, { profile: 'round', capEnds: true });
    trunk.upperTorsoHost.add(makeMesh('oxygen_hose', hoseGeo, matUnder));
    hoseGeo.dispose();

    let thrusterLPivot = null;
    const rNozzle = 0.028 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.38),
            packY - L.packH * 0.36,
            packZ - L.packD * 0.14
        ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 35] }
        });
        if (side === 'l') thrusterLPivot = tPivot;
        const tOff = makeOffsetGroup(tPivot, `thruster_${side}_offset`, [0.22, 0, -sgn * 0.14]);
        const nozGeo = makeLatheProfile([
            [0, 0.022 * S], [rNozzle * 0.76, 0.022 * S], [rNozzle * 0.62, -0.010 * S],
            [rNozzle * 1.04, -0.056 * S], [rNozzle * 0.84, -0.056 * S], [0, -0.036 * S]
        ], 14);
        tOff.add(markNamedPart(makeMesh(`thruster_nozzle_${side}`, nozGeo, matMetal)));
        nozGeo.dispose();

        const glowGeo = makeLatheProfile([
            [0, -0.034 * S], [rNozzle * 0.72, -0.034 * S], [rNozzle * 0.66, -0.052 * S], [0, -0.052 * S]
        ], 12);
        tOff.add(makeMesh(`thruster_glow_${side}`, glowGeo, matCore, false));
        glowGeo.dispose();
    }

    // Head, Stylized Eyes, Blush & 6-Channel Facial Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.4, scaleY: 0.75, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'upturned_cute' : roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle === 'visor_vocoder' ? 'sculpted_cavity' : roleProfile.mouthStyle
    });

    // Headgear Variants (`open_pilot_helm` | `sealed_eva_helm` | `headset_only`)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'open_pilot_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false, underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.08,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -38, chinGuard: false, browPeak: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('pilot_helmet_shell', helmGeo, matSuit));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.036 * S, 0.010 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], headCenterY + visorPivotOffset[1], visorPivotOffset[2]
        ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 10] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', [-0.24, 0, 0]);
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOffset
        });
        visorOffset.add(markNamedPart(makeMesh('pilot_flip_visor', visorGeo, matVisor, false)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.022 * S);
            const podGeo = makeLatheProfile([
                [0, 0], [0.042 * S, 0], [0.044 * S, 0.018 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]
            ], 14);
            const pod = makeMesh(`helm_comm_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matUnder);
            pod.position.set(podPt[0], headCenterY + podPt[1], podPt[2]);
            pod.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(pod);
            podGeo.dispose();
        }
        // Asymmetric comms antenna (left) & boom mic (right)
        const antBase = evalVinylHeadPoint(L.headH, 90, 8, 0.038 * S);
        const antGeo = makeTaperedTube([
            [antBase[0], headCenterY + antBase[1], antBase[2]],
            [antBase[0] + 0.014 * S, headCenterY + antBase[1] + 0.13 * S, antBase[2] - 0.02 * S]
        ], [0.008 * S, 0.004 * S], 8, 6, { capEnds: true });
        trunk.headPivot.add(makeMesh('helm_antenna_l', antGeo, matMetal));
        antGeo.dispose();

        const micBase = evalVinylHeadPoint(L.headH, -88, -14, 0.026 * S);
        const micTip = evalVinylHeadPoint(L.headH, -18, -28, 0.024 * S);
        const micGeo = makeTaperedTube([
            [micBase[0], headCenterY + micBase[1], micBase[2]],
            [micBase[0] - 0.01 * S, headCenterY + micBase[1] - 0.03 * S, micBase[2] + 0.08 * S],
            [micTip[0], headCenterY + micTip[1], micTip[2]]
        ], [0.006 * S, 0.005 * S, 0.009 * S], 10, 6, { capEnds: true });
        trunk.headPivot.add(makeMesh('helm_boom_mic_r', micGeo, matUnder));
        micGeo.dispose();
    } else if (headgearStyle === 'sealed_eva_helm') {
        const evaCfg = {
            style: 'eva_helmet', expand: 1.10, crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.11,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 40, faceBotElevDeg: -40
        };
        const evaGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, evaCfg), 0.10);
        const evaMesh = markNamedPart(makeMesh('eva_helmet_shell', evaGeo, matSuit));
        evaMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(evaMesh);
        evaGeo.dispose();

        const domeGeo = makeHelmetVisor(L.headH, { ...evaCfg, visorStyle: 'eva_dome' });
        const domeMesh = markNamedPart(makeMesh('eva_dome_visor', domeGeo, matVisor, false));
        domeMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(domeMesh);
        domeGeo.dispose();

        const beaconPt = evalVinylHeadPoint(L.headH, 0, 76, 0.030 * S);
        const beaconGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.4);
        const beacon = makeMesh('eva_crown_beacon', beaconGeo, matCore, false);
        beacon.position.set(beaconPt[0], headCenterY + beaconPt[1], beaconPt[2]);
        trunk.headPivot.add(beacon);
        beaconGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.032 * S);
            const podGeo = makeLatheProfile([
                [0, 0], [0.048 * S, 0], [0.048 * S, 0.020 * S], [0.036 * S, 0.032 * S], [0, 0.032 * S]
            ], 14);
            const pod = makeMesh(`eva_ear_lock_${sgn > 0 ? 'l' : 'r'}`, podGeo, matMetal);
            pod.position.set(podPt[0], headCenterY + podPt[1], podPt[2]);
            pod.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(pod);
            podGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [
            evalVinylHeadPoint(L.headH, -90, 4, 0.022 * S),
            evalVinylHeadPoint(L.headH, -90, 52, 0.030 * S),
            evalVinylHeadPoint(L.headH, 0, 88, 0.034 * S),
            evalVinylHeadPoint(L.headH, 90, 52, 0.030 * S),
            evalVinylHeadPoint(L.headH, 90, 4, 0.022 * S)
        ].map((p) => [p[0], headCenterY + p[1], p[2]]);
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.45, capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('pilot_headset_band', bandGeo, matUnder)));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cupPt = evalVinylHeadPoint(L.headH, sgn * 90, -4, 0.018 * S);
            const cupGeo = makeLatheProfile([
                [0, 0], [0.046 * S, 0], [0.048 * S, 0.022 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]
            ], 14);
            const cup = makeMesh(`headset_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matHarness);
            cup.position.set(cupPt[0], headCenterY + cupPt[1], cupPt[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);
            cupGeo.dispose();
        }
        const micBase = evalVinylHeadPoint(L.headH, -90, -14, 0.026 * S);
        const micTip = evalVinylHeadPoint(L.headH, -18, -28, 0.024 * S);
        const micGeo = makeTaperedTube([
            [micBase[0], headCenterY + micBase[1], micBase[2]],
            [micBase[0] - 0.01 * S, headCenterY + micBase[1] - 0.03 * S, micBase[2] + 0.08 * S],
            [micTip[0], headCenterY + micTip[1], micTip[2]]
        ], [0.005 * S, 0.005 * S, 0.009 * S], 10, 6, { capEnds: true });
        trunk.headPivot.add(makeMesh('headset_boom_mic_r', micGeo, matUnder));
        micGeo.dispose();
    }

    // Skinned Arms, Flight Cuffs, Wrist Telemetry HUD, Mitten Gloves & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.30, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, armBandGeo, matHarness));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`flight_bracer_${side}`, bracerGeo, matUnder)));
        bracerGeo.dispose();

        // Asymmetric left-forearm wrist telemetry console
        if (side === 'l') {
            const hudBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.10);
            const hudBox = makeMesh('wrist_hud_console', hudBoxGeo, matMetal);
            hudBox.position.set(0.048 * S, -L.lowerArmLen * 0.56, 0.010 * S);
            hudBox.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(hudBox);
            hudBoxGeo.dispose();

            mountSurfaceDecal('wrist_hud_screen', hudBox, matWristHud, [0.026 * S, 0.056 * S], {
                face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto'
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matUnder, {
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
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSuit));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.095 * S, 0.004 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matHarness);
            trimMesh.position.set(sgn * (pW * 0.58), 0.010 * S, 0);
            trimMesh.rotation.z = -sgn * 0.45;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.064 * S, 0.005 * S, 2, 2.4, 0.75), 0.10);
                const fin = makeMesh(`pauldron_fin_${side}`, finGeo, matMetal);
                fin.position.set(sgn * (pW * 0.62), 0.052 * S, -0.012 * S);
                fin.rotation.z = -sgn * 0.28;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    // Skinned Legs, Thigh Harness Straps, Knee Guards & Mag-Lock Flight Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: rLegTop, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighStrapGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.50, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_harness_${side}`, thighStrapGeo, matHarness));
        thighStrapGeo.dispose();

        if (side === 'r') {
            const holsterGeo = makeRoundedBox(0.042 * S, 0.11 * S, 0.068 * S, 0.012 * S, 2, 2.4);
            const holster = makeMesh('thigh_holster_pod_r', holsterGeo, matUnder);
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.38, 0.008 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();
        }

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.082 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.10);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matUnder);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matUnder, sole: matMetal, hardware: matHarness
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Driven Blind-Plug Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.82), trunk.toUpperTorsoY(L.torsoH * 0.94), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0, -0.058 * S, -0.012 * S], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.098 * S), -0.05 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_pilot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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