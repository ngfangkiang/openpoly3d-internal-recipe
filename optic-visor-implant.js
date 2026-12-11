// Asset: optic_visor_implant | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Cybernetic wrap-around face_wear optic visor with flip-up hinge, foldable temples, and asymmetric targeting pod.
// Rig: hinge_mechanism (attach-point) | Zeroed Rest Pose | PBR 5-tier roughness ladder + localized Night HUD.

export const meta = {
    id: 'optic_visor_implant',
    name: 'Optic Visor Implant',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_visor', 'foldable_temples'],
    sceneTags: ['visor', 'cybernetic', 'optic', 'implant', 'scifi', 'face_wear', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cobalt', options: ['cyber_cobalt', 'stealth_onyx', 'trauma_amber'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hasOpticPod: { type: 'boolean', group: 'structure', default: true },
        hasCranialAntenna: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Netrunner Standard', values: { colorway: 'cyber_cobalt', fitClearance: 1.0, hasOpticPod: true, hasCranialAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Sleek Visor', values: { colorway: 'stealth_onyx', fitClearance: 0.9, hasOpticPod: false, hasCranialAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tactical Rig', values: { colorway: 'trauma_amber', fitClearance: 1.15, hasOpticPod: true, hasCranialAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night HUD Active', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, hasOpticPod: true, hasCranialAntenna: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flipped Scout Monocle', values: { colorway: 'trauma_amber', fitClearance: 1.0, hasOpticPod: true, hasCranialAntenna: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_tactical_helmet', 'neural_collar_pack', 'holo_wrist_deck', 'scifi_netrunner_agent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cobalt', 'stealth_onyx', 'trauma_amber'], 'cyber_cobalt');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hasOpticPod = options.hasOpticPod !== undefined ? Boolean(options.hasOpticPod) : true;
    const hasCranialAntenna = options.hasCranialAntenna !== undefined ? Boolean(options.hasCranialAntenna) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasOpticPod, hasCranialAntenna, openAmount, nightMode, scale: S });

    const PALETTES = {
        cyber_cobalt: { primary: '#2F4C7A', trim: '#262C36', metal: '#B8C4D0', pad: '#464E59', glass: '#8FD3F4', core: '#00E5FF' },
        stealth_onyx: { primary: '#363C46', trim: '#20242B', metal: '#7E8896', pad: '#3A3F47', glass: '#5AB8D9', core: '#FF3B6B' },
        trauma_amber: { primary: '#D48A2C', trim: '#2C323B', metal: '#D4A24C', pad: '#4B4036', glass: '#9CE0F8', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.012, clr.bridgeZ || 0.015) * S,
        templeHalfW: Math.max(0.142, clr.templeHalfW || 0.152) * S,
        templeLen: Math.max(0.185, clr.templeLen || 0.205) * S,
        browY: 0.036 * S,
        flipPivotY: 0.044 * S,
        flipPivotZ: (Math.max(0.012, clr.bridgeZ || 0.015) + 0.018) * S,
        templeHingeZ: (Math.max(0.012, clr.bridgeZ || 0.015) - 0.036) * S,
        visorHalfW: (Math.max(0.142, clr.templeHalfW || 0.152) + 0.008) * S,
        visorArcDepth: 0.064 * S,
        rTrunnion: 0.012 * S,
        rOptic: 0.019 * S,
        rLens: 0.014 * S,
        rBolt: 0.005 * S
    });

    const matPrimary = makeMat('mat_visor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_visor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matPad = makeMat('mat_visor_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_visor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matCore = makeMat('mat_visor_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHudDecal = makeCanvasDecal('mat_visor_hud', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.core;
        ctx.fillStyle = pal.core;
        ctx.lineWidth = 4;

        const cxL = w * 0.28;
        const cxR = w * 0.72;
        const cy = h * 0.50;
        const rReticle = h * 0.26;

        for (const cx of [cxL, cxR]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rReticle, 0.25, Math.PI * 0.75);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, rReticle, Math.PI * 1.25, Math.PI * 1.75);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx - rReticle * 1.35, cy);
            ctx.lineTo(cx - rReticle * 0.65, cy);
            ctx.moveTo(cx + rReticle * 0.65, cy);
            ctx.lineTo(cx + rReticle * 1.35, cy);
            ctx.stroke();
        }

        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.44, h * 0.30, w * 0.12, h * 0.40);
        for (let i = 0; i < 5; i++) {
            const tx = w * 0.16 + i * w * 0.17;
            ctx.beginPath();
            ctx.moveTo(tx, h * 0.14);
            ctx.lineTo(tx, h * 0.20);
            ctx.stroke();
        }

        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('OPTIC-V4 // LOCK', w * 0.50, h * 0.86, w * 0.42);
    }, {
        width: 512, height: 256, transparent: true, alphaTest: 0.1,
        roughness: 0.18, metalness: 0.05,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.2 : 0.2,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.2,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cobalt;
        if (matByName.mat_visor_primary) matByName.mat_visor_primary.color.set(p.primary);
        if (matByName.mat_visor_trim) matByName.mat_visor_trim.color.set(p.trim);
        if (matByName.mat_visor_metal) matByName.mat_visor_metal.color.set(p.metal);
        if (matByName.mat_visor_pad) matByName.mat_visor_pad.color.set(p.pad);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.glass);
        if (matByName.mat_visor_core) {
            matByName.mat_visor_core.color.set(p.core);
            setDayEmissive(matByName.mat_visor_core, p.core, 0.25);
            setNightEmissive(matByName.mat_visor_core, p.core, 1.35);
        }
        if (matByName.mat_visor_hud) {
            setDayEmissive(matByName.mat_visor_hud, p.core, 0.20);
            setNightEmissive(matByName.mat_visor_hud, p.core, 1.20);
        }
    });

    // ---- 1. Static Nose-Bridge & Brow Anchor Chassis (animGroup) ----
    const bridgeCore = markNamedPart(makeMesh('bridge_core', makeRoundedBox(0.044 * S, 0.046 * S, 0.028 * S, 0.008 * S, 2, 2.4), matTrim));
    bridgeCore.position.set(0, 0.012 * S, L.bridgeZ);
    animGroup.add(bridgeCore);

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const pad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5), matPad);
        pad.position.set(sgn * 0.018 * S, -0.010 * S, L.bridgeZ - 0.010 * S);
        pad.rotation.z = sgn * 0.22;
        animGroup.add(pad);
    }

    const browPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = -1 + (2 * i) / 8;
        const x = u * L.templeHalfW;
        const z = L.bridgeZ + 0.010 * S - (L.bridgeZ + 0.010 * S - L.templeHingeZ) * (u * u);
        browPts.push([x, L.browY, z]);
    }
    const browRail = markNamedPart(makeMesh('brow_rail_base', makeTaperedTube(browPts, 0.011 * S, lodSeg(16, 10), lodSeg(8, 6), {
        profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(browRail);

    const bridgeHinge = markNamedPart(makeMesh('bridge_hinge_knuckle', makeRoundedBox(0.056 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal));
    bridgeHinge.position.set(0, L.flipPivotY, L.flipPivotZ - 0.006 * S);
    animGroup.add(bridgeHinge);

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const bolt = makeMesh(`bridge_bolt_${side}`, boltGeo, matMetal);
        bolt.position.set(sgn * 0.030 * S, L.flipPivotY, L.flipPivotZ);
        animGroup.add(bolt);

        const trunnionGeo = makeLatheProfile([
            [0, -0.015 * S], [L.rTrunnion * 0.85, -0.015 * S],
            [L.rTrunnion, -0.010 * S], [L.rTrunnion, 0.010 * S],
            [L.rTrunnion * 0.85, 0.015 * S], [0, 0.015 * S]
        ], lodSeg(12, 8));
        const trunnion = makeMesh(`hinge_trunnion_${side}`, trunnionGeo, matMetal);
        trunnion.position.set(sgn * L.templeHalfW, L.browY, L.templeHingeZ);
        animGroup.add(trunnion);
    }

    // ---- 2. Articulated Flip-Up Visor Assembly (frame_flip_pivot) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.flipPivotY, L.flipPivotZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flipRad = -openAmount * (80 * Math.PI / 180);
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [flipRad, 0, 0] });

    const buildVisorArc = (yCenter, zFrontOffset, halfW, arcDepth, dipCenterY = 0) => {
        const pts = [];
        for (let i = 0; i <= 10; i++) {
            const u = -1 + (2 * i) / 10;
            const x = u * halfW;
            const z = zFrontOffset - arcDepth * (u * u);
            const y = yCenter + dipCenterY * (1 - u * u);
            pts.push([x, y, z]);
        }
        return pts;
    };

    const visorBaseY = -0.044 * S;
    const visorFrontZ = 0.014 * S;

    const cowlStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.012 * S, scaleY: 0.014 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.022 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.020 * S, scaleY: 0.024 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.012 * S, scaleY: 0.014 * S }
    ];
    const visorBrowCowl = markNamedPart(makeMesh(
        'visor_brow_cowl',
        makeLoftSurface(buildVisorArc(visorBaseY + 0.036 * S, visorFrontZ + 0.002 * S, L.visorHalfW, L.visorArcDepth, 0.005 * S), cowlStations, {
            tubularSeg: lodSeg(18, 12), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        }),
        matPrimary
    ));
    frameFlipOffset.add(visorBrowCowl);

    const rimStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.008 * S, scaleY: 0.011 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.011 * S, scaleY: 0.015 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.009 * S, scaleY: 0.014 * S },
        { t: 0.65, profile: 'rect', scaleX: 0.011 * S, scaleY: 0.015 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.008 * S, scaleY: 0.011 * S }
    ];
    const visorLowerRim = markNamedPart(makeMesh(
        'visor_lower_rim',
        makeLoftSurface(buildVisorArc(visorBaseY - 0.030 * S, visorFrontZ + 0.001 * S, L.visorHalfW * 0.96, L.visorArcDepth * 0.94, 0.012 * S), rimStations, {
            tubularSeg: lodSeg(18, 12), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        }),
        matTrim
    ));
    frameFlipOffset.add(visorLowerRim);

    const backingStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.030 * S, scaleY: 0.007 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.052 * S, scaleY: 0.008 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.044 * S, scaleY: 0.008 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.052 * S, scaleY: 0.008 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.030 * S, scaleY: 0.007 * S }
    ];
    const visorBacking = makeMesh(
        'visor_backing_core',
        makeLoftSurface(buildVisorArc(visorBaseY + 0.004 * S, visorFrontZ - 0.015 * S, L.visorHalfW * 0.92, L.visorArcDepth * 0.88, 0.004 * S), backingStations, {
            tubularSeg: lodSeg(16, 10), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        }),
        matTrim
    );
    frameFlipOffset.add(visorBacking);

    const glassStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.032 * S, scaleY: 0.006 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.058 * S, scaleY: 0.007 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.048 * S, scaleY: 0.007 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.058 * S, scaleY: 0.007 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.032 * S, scaleY: 0.006 * S }
    ];
    const visorGlass = markNamedPart(makeMesh(
        'visor_glass_shield',
        makeLoftSurface(buildVisorArc(visorBaseY + 0.004 * S, visorFrontZ + 0.007 * S, L.visorHalfW * 0.97, L.visorArcDepth * 0.96, 0.005 * S), glassStations, {
            tubularSeg: lodSeg(20, 12), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        }),
        matGlass,
        false
    ));
    frameFlipOffset.add(visorGlass);

    mountSurfaceDecal('visor_hud_decal', visorGlass, matHudDecal, [0.16 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: frameFlipOffset
    });

    const statusBar = makeMesh('visor_status_bar', makeRoundedBox(0.068 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.2), matCore, false);
    statusBar.position.set(0, visorBaseY + 0.036 * S, visorFrontZ + 0.015 * S);
    frameFlipOffset.add(statusBar);

    const innerOpticGeo = makeLatheProfile([
        [0, 0], [L.rOptic, 0], [L.rOptic, 0.010 * S],
        [L.rOptic * 0.78, 0.013 * S], [0, 0.013 * S]
    ], lodSeg(14, 10));
    innerOpticGeo.rotateX(Math.PI * 0.5);

    const ledRingGeo = new THREE.TorusGeometry(L.rOptic * 0.64, 0.0022 * S, 6, lodSeg(14, 10));

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const eyeX = sgn * 0.056 * S;
        const eyeZ = visorFrontZ - 0.011 * S - L.visorArcDepth * 0.12;
        const optic = makeMesh(`visor_inner_optic_${side}`, innerOpticGeo, matMetal);
        optic.position.set(eyeX, visorBaseY + 0.006 * S, eyeZ);
        optic.rotation.y = sgn * 0.16;
        frameFlipOffset.add(optic);

        const ring = makeMesh(`visor_led_ring_${side}`, ledRingGeo, matCore, false);
        ring.position.set(eyeX + sgn * 0.002 * S, visorBaseY + 0.006 * S, eyeZ + 0.013 * S);
        ring.rotation.y = sgn * 0.16;
        frameFlipOffset.add(ring);

        const vent = makeMesh(
            `visor_vent_${side}`,
            makeRecessedPanel(0.016 * S, 0.028 * S, 0.034 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPrimary
        );
        vent.position.set(sgn * (L.visorHalfW - 0.004 * S), visorBaseY + 0.006 * S, visorFrontZ - L.visorArcDepth * 0.86);
        frameFlipOffset.add(vent);
    }

    // ---- 3. Conditional Asymmetric Right-Side (-X) Tactical Targeting Optic Pod ----
    if (hasOpticPod) {
        const podX = -(L.visorHalfW * 0.66);
        const podY = visorBaseY + 0.004 * S;
        const podZ = visorFrontZ + 0.010 * S - L.visorArcDepth * 0.42;

        const podHousing = markNamedPart(makeMesh('optic_pod_housing', makeRoundedBox(0.046 * S, 0.044 * S, 0.042 * S, 0.009 * S, 2, 2.4), matPrimary));
        podHousing.position.set(podX, podY, podZ);
        podHousing.rotation.y = -0.22;
        frameFlipOffset.add(podHousing);

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.016 * S],
            [L.rLens * 1.02, 0.020 * S], [L.rLens * 1.02, 0.034 * S],
            [L.rLens * 0.90, 0.038 * S], [0, 0.038 * S]
        ], lodSeg(16, 10));
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh('optic_lens_barrel', barrelGeo, matMetal));
        barrel.position.set(podX - 0.004 * S, podY + 0.002 * S, podZ + 0.012 * S);
        barrel.rotation.y = -0.18;
        frameFlipOffset.add(barrel);

        const lensGlassGeo = makeLatheProfile([
            [0, 0], [L.rLens * 0.84, 0], [L.rLens * 0.82, 0.006 * S],
            [L.rLens * 0.45, 0.011 * S], [0, 0.013 * S]
        ], lodSeg(14, 10));
        lensGlassGeo.rotateX(Math.PI * 0.5);
        const lensGlass = makeMesh('optic_lens_glass', lensGlassGeo, matGlass, false);
        lensGlass.position.set(podX - 0.010 * S, podY + 0.002 * S, podZ + 0.044 * S);
        lensGlass.rotation.y = -0.18;
        frameFlipOffset.add(lensGlass);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [podX - 0.008 * S, podY + 0.002 * S, podZ + 0.038 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, -0.18, 0] });
        const apertureRing = makeMesh('optic_aperture_ring', new THREE.TorusGeometry(L.rLens * 0.72, 0.0028 * S, 6, lodSeg(14, 10)), matMetal);
        const coreEmitter = makeMesh('optic_core_emitter', makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)), matCore, false);
        coreEmitter.position.set(0, 0, -0.002 * S);
        coreOffset.add(apertureRing, coreEmitter);

        const laserTube = makeMesh(
            'optic_laser_module',
            makeTaperedTube([[podX + 0.006 * S, podY - 0.022 * S, podZ - 0.004 * S], [podX + 0.002 * S, podY - 0.022 * S, podZ + 0.036 * S]], [0.0065 * S, 0.005 * S], 8, 8),
            matTrim
        );
        frameFlipOffset.add(laserTube);
    }

    // ---- 4. Articulated Left (+X) & Right (-X) Foldable Temple Arms ----
    let templeLOffsetRef = null;
    let templeROffsetRef = null;

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.browY, L.templeHingeZ], {
            role: 'temple_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 90] : [-90, 0] }
        }));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, { rot: [0, 0, 0] });
        if (sgn > 0) templeLOffsetRef = templeOffset;
        else templeROffsetRef = templeOffset;

        const armPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.008 * S, -0.002 * S, -L.templeLen * 0.36],
            [sgn * 0.006 * S, -0.006 * S, -L.templeLen * 0.74],
            [-sgn * 0.012 * S, -0.028 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube(armPts, [0.013 * S, 0.014 * S, 0.012 * S, 0.009 * S], lodSeg(14, 10), 8, {
                profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0]
            }),
            matPrimary
        ));
        templeOffset.add(armMesh);

        const earPad = makeMesh(`temple_pad_${side}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.068 * S, 0.004 * S, 2, 2.5), matPad);
        earPad.position.set(-sgn * 0.006 * S, -0.006 * S, -L.templeLen * 0.68);
        templeOffset.add(earPad);

        const jackPod = makeMesh(`temple_cap_${side}`, makeRoundedBox(0.018 * S, 0.032 * S, 0.056 * S, 0.006 * S, 2, 2.4), matTrim);
        jackPod.position.set(sgn * 0.012 * S, -0.002 * S, -L.templeLen * 0.34);
        templeOffset.add(jackPod);

        const portGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.006 * S, 0.009 * S], [0, 0.009 * S]
        ], 10);
        portGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const portMesh = makeMesh(`temple_port_${side}`, portGeo, matMetal);
        portMesh.position.set(sgn * 0.018 * S, -0.002 * S, -L.templeLen * 0.34);
        templeOffset.add(portMesh);

        const ledPip = makeMesh(`temple_led_${side}`, makeRoundedBox(0.006 * S, 0.006 * S, 0.016 * S, 0.002 * S, 2, 2.2), matCore, false);
        ledPip.position.set(sgn * 0.021 * S, 0.010 * S, -L.templeLen * 0.34);
        templeOffset.add(ledPip);

        const rivet = makeMesh(`temple_rivet_${side}`, boltGeo, matMetal);
        rivet.position.set(sgn * 0.011 * S, 0, -0.012 * S);
        templeOffset.add(rivet);

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: templeOffset,
            center: [0, -0.006 * S, -L.templeLen * 0.5],
            halfExtents: [0.022 * S, 0.026 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 5. Conditional Asymmetric Left-Side (+X) Cranial Telemetry Fin & Neural Cable ----
    if (hasCranialAntenna && templeLOffsetRef) {
        const finBase = markNamedPart(makeMesh('cranial_fin_base', makeRoundedBox(0.020 * S, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.4), matTrim));
        finBase.position.set(0.014 * S, 0.008 * S, -L.templeLen * 0.66);
        templeLOffsetRef.add(finBase);

        const finPts = [
            [0.018 * S, 0],
            [-0.026 * S, 0],
            [-0.068 * S, 0.074 * S],
            [-0.044 * S, 0.080 * S],
            [0.006 * S, 0.026 * S]
        ];
        const finBlade = markNamedPart(makeMesh('cranial_fin_blade', makeBeveledExtrude(finPts, 0.009 * S, 0.0025 * S, {
            axis: 'x', bevelSegments: 2
        }), matPrimary));
        finBlade.position.set(0.019 * S, 0.014 * S, -L.templeLen * 0.66);
        templeLOffsetRef.add(finBlade);

        const finTipLed = makeMesh('cranial_fin_tip_led', makeRoundedBox(0.008 * S, 0.010 * S, 0.012 * S, 0.002 * S, 2, 2.2), matCore, false);
        finTipLed.position.set(0.015 * S, 0.088 * S, -L.templeLen * 0.66 - 0.056 * S);
        templeLOffsetRef.add(finTipLed);

        const cablePts = [
            [0.016 * S, -0.008 * S, -L.templeLen * 0.38],
            [0.026 * S, -0.026 * S, -L.templeLen * 0.52],
            [0.014 * S, -0.020 * S, -L.templeLen * 0.68]
        ];
        const neuralCable = makeMesh('neural_cable_l', makeTaperedTube(cablePts, 0.0045 * S, 10, 6), matTrim);
        templeLOffsetRef.add(neuralCable);
    }

    // ---- 6. Mandatory Socket & Primary Visor Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_visor_front', type: 'box', parentNode: frameFlipOffset,
        center: [0, visorBaseY + 0.004 * S, visorFrontZ - L.visorArcDepth * 0.35],
        halfExtents: [L.visorHalfW * 1.04, 0.056 * S, L.visorArcDepth * 0.65],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}