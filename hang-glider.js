// Asset: hang_glider | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (wings) | Rig: aquatic_flyer | Rogallo Back-Mount Hang Glider

export const meta = {
    id: 'hang_glider',
    name: 'Rogallo Sport Hang Glider',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'glide_flight'],
    sceneTags: ['wings', 'glider', 'wearable', 'adventure', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_sunburst', options: ['alpine_sunburst', 'coastal_cyan', 'carbon_stealth'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasFlightPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Sunburst Glide', values: { colorway: 'alpine_sunburst', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasFlightPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Packed Trail Fold', values: { colorway: 'alpine_sunburst', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasFlightPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coastal Soarer', values: { colorway: 'coastal_cyan', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasFlightPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Stealth Beacon', values: { colorway: 'carbon_stealth', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasFlightPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ultralight Ridge Runner', values: { colorway: 'coastal_cyan', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasFlightPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'aviator_goggles', 'explorer_backpack', 'wind_gust_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_sunburst', 'coastal_cyan', 'carbon_stealth'], 'alpine_sunburst');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasFlightPod = options.hasFlightPod !== undefined ? Boolean(options.hasFlightPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasFlightPod, nightMode, scale: S });

    const PALETTES = {
        alpine_sunburst: { sail: '#FFF6E5', stripe: '#E04F33', frame: '#B8C4D0', trim: '#3A414A', pad: '#5A3A22', beacon: '#FF9E2C' },
        coastal_cyan: { sail: '#EEF5FB', stripe: '#2F6FD6', frame: '#C8D4E0', trim: '#2E333B', pad: '#3A414A', beacon: '#00E5FF' },
        carbon_stealth: { sail: '#3A414A', stripe: '#D4A24C', frame: '#525964', trim: '#262B32', pad: '#322922', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_sunburst;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.062 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.44 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        keelTopY: 0.34 * S,
        keelBotY: -0.44 * S,
        kingpostLen: 0.26 * S,
        barDropY: -0.34 * S,
        barHalfW: 0.24 * S,
        barOutZ: 0.14 * S,
        rKeel: 0.019 * S,
        rSpar: 0.022 * S,
        rBatten: 0.008 * S,
        rBar: 0.013 * S,
        rWire: 0.0038 * S
    });

    const matFrame = makeMat('mat_glider_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_glider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matSail = makeMat('mat_sail_cloth', 'cloth_accent', {
        color: pal.sail, roughness: 0.68, metalness: 0.03, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matStripe = makeMat('mat_sail_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.50, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_harness_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGrip = makeMat('mat_grip_rubber', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matVarioDial = makeCanvasDecal('mat_vario_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (-210 + i * 24) * Math.PI / 180;
            const r0 = rad * 0.72;
            const r1 = rad * 0.88;
            ctx.strokeStyle = i >= 9 ? '#FF9E2C' : '#EEF5FB';
            ctx.lineWidth = w * 0.022;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.44);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VARIO', cx, cy + rad * 0.42, rad * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.15,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_sunburst;
        if (matByName.mat_sail_cloth) matByName.mat_sail_cloth.color.set(p.sail);
        if (matByName.mat_sail_stripe) matByName.mat_sail_stripe.color.set(p.stripe);
        if (matByName.mat_glider_frame) matByName.mat_glider_frame.color.set(p.frame);
        if (matByName.mat_glider_trim) matByName.mat_glider_trim.color.set(p.trim);
        if (matByName.mat_harness_pad) matByName.mat_harness_pad.color.set(p.pad);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.25);
            setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.5);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(0.22 * S, 0.24 * S, 0.058 * S, 0.018 * S, 2, 2.4), matTrim));
    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.20 * S, 0.032 * S, 0.012 * S, 2, 2.4), matPad);
    hubMountPad.position.set(0, 0, -0.044 * S);
    const hubCushion = makeMesh('harness_pad_cushion', makeRoundedBox(0.14 * S, 0.16 * S, 0.022 * S, 0.009 * S, 2, 2.5), matPad);
    hubCushion.position.set(0, 0, -0.056 * S);
    hubBone.add(hubPlate, hubMountPad, hubCushion);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const strapLoop = makeMesh(`harness_strap_${tag}`, makeRoundedBox(0.038 * S, 0.14 * S, 0.032 * S, 0.010 * S, 2, 2.3), matStripe);
        strapLoop.position.set(sgn * 0.072 * S, 0.02 * S, -0.028 * S);
        const buckle = makeMesh(`harness_buckle_${tag}`, makeRoundedBox(0.046 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.2), matFrame);
        buckle.position.set(sgn * 0.072 * S, -0.055 * S, -0.026 * S);
        hubBone.add(strapLoop, buckle);
    }

    const keelTube = markNamedPart(makeMesh('keel_main_tube', makeTaperedTube(
        [[0, L.keelBotY, 0.016 * S], [0, 0, 0.024 * S], [0, L.keelTopY, 0.016 * S]],
        [L.rKeel * 0.88, L.rKeel * 1.08, L.rKeel * 0.92], 12, 10
    ), matFrame));
    const noseConeGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.024 * S, 0.055 * S], [0.010 * S, 0.105 * S], [0, 0.125 * S]
    ], 12);
    const noseCone = markNamedPart(makeMesh('keel_nose_cone', noseConeGeo, matStripe));
    noseCone.position.set(0, L.keelTopY - 0.015 * S, 0.016 * S);
    const tailBoom = makeMesh('keel_tail_boom', makeTaperedTube(
        [[0, L.keelBotY + 0.02 * S, 0.016 * S], [0, L.keelBotY - 0.14 * S, 0.042 * S]],
        [L.rKeel * 0.82, L.rKeel * 0.45], 8, 8
    ), matTrim);
    const tailFin = makeMesh('keel_tail_fin', makeRoundedBox(0.018 * S, 0.15 * S, 0.10 * S, 0.007 * S, 2, 2.3), matStripe);
    tailFin.position.set(0, L.keelBotY - 0.08 * S, 0.068 * S);
    tailFin.rotation.x = 0.24;
    hubBone.add(keelTube, noseCone, tailBoom, tailFin);

    const kingpostMast = markNamedPart(makeMesh('kingpost_mast', makeTaperedTube(
        [[0, 0.04 * S, 0.018 * S], [0, 0.08 * S, L.kingpostLen]],
        [L.rKeel * 0.85, L.rKeel * 0.56], 8, 8
    ), matFrame));
    const kingpostCapGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.018 * S, 0.022 * S], [0.008 * S, 0.036 * S], [0, 0.040 * S]
    ], 10);
    const kingpostCap = makeMesh('kingpost_cap', kingpostCapGeo, matStripe);
    kingpostCap.position.set(0, 0.08 * S, L.kingpostLen - 0.008 * S);
    kingpostCap.rotation.x = Math.PI * 0.5;
    hubBone.add(kingpostMast, kingpostCap);

    const kingTip = [0, 0.08 * S, L.kingpostLen - 0.005 * S];
    hubBone.add(makeStrutBetween('rigging_wire_nose', kingTip, [0, L.keelTopY - 0.02 * S, 0.018 * S], L.rWire, matFrame, { embed: 0.008 * S }));
    hubBone.add(makeStrutBetween('rigging_wire_tail', kingTip, [0, L.keelBotY + 0.04 * S, 0.018 * S], L.rWire, matFrame, { embed: 0.008 * S }));

    const barPivot = markNamedPart(makeBonePivot('control_bar_pivot', hubBone, [0, -0.05 * S, 0.028 * S], {
        role: 'control_bar', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 15] }
    }));
    const barHost = makeBoneOffset(barPivot, 'control_bar_offset', [-foldAmount * 0.82, 0, 0], [0, 0, 0], { isPreview: true });
    const barAnchorTop = [0, 0, 0];
    const barCornerL = [-L.barHalfW, L.barDropY, L.barOutZ];
    const barCornerR = [L.barHalfW, L.barDropY, L.barOutZ];
    barHost.add(
        makeStrutBetween('control_bar_downtube_l', barAnchorTop, barCornerL, L.rBar, matFrame, { embed: 0.012 * S }),
        makeStrutBetween('control_bar_downtube_r', barAnchorTop, barCornerR, L.rBar, matFrame, { embed: 0.012 * S }),
        makeStrutBetween('control_bar_base', barCornerL, barCornerR, L.rBar * 1.15, matTrim, { embed: 0.010 * S })
    );
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cornerBracket = makeMesh(`control_bar_corner_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.3), matStripe);
        cornerBracket.position.set(sgn * L.barHalfW, L.barDropY, L.barOutZ);
        const grip = makeMesh(`control_bar_grip_${tag}`, makeTaperedTube(
            [[sgn * (L.barHalfW * 0.28), L.barDropY, L.barOutZ], [sgn * (L.barHalfW * 0.82), L.barDropY, L.barOutZ]],
            [L.rBar * 1.48, L.rBar * 1.48], 6, 8
        ), matGrip);
        barHost.add(cornerBracket, grip);
    }

    if (hasFlightPod) {
        const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.02 * S, 0.056 * S], {
            role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-15, 15] }
        }));
        const podHousing = makeMesh('flight_pod_housing', makeRoundedBox(0.092 * S, 0.092 * S, 0.044 * S, 0.016 * S, 2, 2.5), matTrim);
        const podRimGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.038 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const podBezel = makeMesh('flight_pod_bezel', podRimGeo, matFrame);
        podBezel.position.set(0, 0, 0.018 * S);
        podBezel.rotation.x = Math.PI * 0.5;
        corePivot.add(podHousing, podBezel);

        mountSurfaceDecal('vario_dial_decal', podHousing, matVarioDial, [0.064 * S, 0.064 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: corePivot
        });

        const beaconLens = makeMesh('kingpost_beacon_lens', new THREE.SphereGeometry(0.018 * S, 10, 8), matBeacon, false);
        beaconLens.position.set(0, 0.08 * S, L.kingpostLen + 0.028 * S);
        hubBone.add(beaconLens);

        const camBody = makeMesh('action_cam_body', makeRoundedBox(0.052 * S, 0.042 * S, 0.040 * S, 0.010 * S, 2, 2.3), matTrim);
        camBody.position.set(0.095 * S, 0.135 * S, 0.032 * S);
        const camLens = makeMesh('action_cam_lens', new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.016 * S, 10), matGlass, false);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(0.095 * S, 0.135 * S, 0.052 * S);
        const camLed = makeMesh('action_cam_led', new THREE.SphereGeometry(0.005 * S, 6, 6), matBeacon, false);
        camLed.position.set(0.112 * S, 0.148 * S, 0.050 * S);
        hubBone.add(camBody, camLens, camLed);
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const shBracket = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.082 * S, 0.072 * S, 0.064 * S, 0.016 * S, 2, 2.4), matTrim);
        shBracket.position.set(sgn * 0.024 * S, 0.015 * S, 0);
        const shBolt = makeMesh(`wing_shoulder_bolt_${side}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.074 * S, 8), matFrame);
        shBolt.rotation.x = Math.PI * 0.5;
        shBolt.position.set(sgn * 0.024 * S, 0.015 * S, 0);
        chain.shoulderHost.add(shBracket, shBolt);

        chain.shoulderHost.add(
            makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [L.rSpar * 1.15, L.rSpar], 10, 8), matFrame),
            makeMesh(`wing_humerus_cuff_${side}`, makeTaperedTube(
                [[chain.humerusEndLocal[0] * 0.22, chain.humerusEndLocal[1] * 0.22, chain.humerusEndLocal[2] * 0.22],
                 [chain.humerusEndLocal[0] * 0.82, chain.humerusEndLocal[1] * 0.82, chain.humerusEndLocal[2] * 0.82]],
                [L.rSpar * 1.38, L.rSpar * 1.28], 8, 8
            ), matStripe)
        );

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.060 * S, 0.058 * S, 0.054 * S, 0.014 * S, 2, 2.4), matTrim);
        chain.elbowHost.add(
            elKnuckle,
            makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [L.rSpar, L.rSpar * 0.78], 10, 8), matFrame),
            makeMesh(`wing_radius_cuff_${side}`, makeTaperedTube(
                [[chain.radiusEndLocal[0] * 0.18, chain.radiusEndLocal[1] * 0.18, chain.radiusEndLocal[2] * 0.18],
                 [chain.radiusEndLocal[0] * 0.78, chain.radiusEndLocal[1] * 0.78, chain.radiusEndLocal[2] * 0.78]],
                [L.rSpar * 1.24, L.rSpar * 1.04], 8, 8
            ), matStripe)
        );

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.048 * S, 0.048 * S, 0.046 * S, 0.012 * S, 2, 2.4), matTrim);
        const manusSpar = makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [L.rSpar * 0.78, L.rSpar * 0.36], 10, 8), matFrame);
        const tipCap = makeMesh(`wing_tip_cap_${side}`, makeRoundedBox(0.042 * S, 0.064 * S, 0.036 * S, 0.012 * S, 2, 2.5), matStripe);
        tipCap.position.set(chain.manusEndLocal[0], chain.manusEndLocal[1], chain.manusEndLocal[2]);
        chain.wristHost.add(wrKnuckle, manusSpar, tipCap);

        let bIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            bIdx++;
            chain.wristHost.add(makeMesh(`wing_batten_${bIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [L.rBatten * 1.15, L.rBatten * 0.55], 8, 6), matTrim));
        }

        if (hasFlightPod) {
            const tipLight = makeMesh(`wing_tip_light_${side}`, new THREE.SphereGeometry(0.013 * S, 8, 6), matBeacon, false);
            tipLight.position.set(chain.manusEndLocal[0] + sgn * 0.018 * S, chain.manusEndLocal[1], chain.manusEndLocal[2] + 0.012 * S);
            const streamer = makeMesh(`wing_streamer_${side}`, makeTaperedTube([
                [chain.manusEndLocal[0], chain.manusEndLocal[1], chain.manusEndLocal[2]],
                [chain.manusEndLocal[0] + sgn * 0.04 * S, chain.manusEndLocal[1] - 0.14 * S, chain.manusEndLocal[2] + 0.06 * S],
                [chain.manusEndLocal[0] + sgn * 0.02 * S, chain.manusEndLocal[1] - 0.28 * S, chain.manusEndLocal[2] + 0.10 * S]
            ], [0.012 * S, 0.016 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 }), matStripe);
            chain.wristHost.add(tipLight, streamer);
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matSail, {
            scallopDepth: 0.14, camber: 0.042, billow: 0.022, curvesInRootBoneSpace: true, receiveShadow: false
        });

        addSocket(`wingtip_trail_${side}`, chain.wristHost, chain.manusEndLocal, [0, 0, 0], { accepts: ['vfx_trail'] });
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.26 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0.02 * S], halfExtents: [0.15 * S, 0.22 * S, 0.08 * S], layer: 'equipment' });
    addCollider({ name: 'col_control_bar', type: 'box', parentNode: barHost, center: [0, L.barDropY * 0.55, L.barOutZ * 0.55], halfExtents: [L.barHalfW, Math.abs(L.barDropY) * 0.55, 0.08 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}