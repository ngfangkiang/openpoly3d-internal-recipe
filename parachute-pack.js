// Asset: parachute_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
// Silhouette: Rounded vinyl-chibi airborne rig with hinged reserve flap, conformed harness & asymmetric beacon/ripcord

export const meta = {
    id: 'parachute_pack',
    name: 'Parachute Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'deployable_chute'],
    sceneTags: ['parachute', 'backpack', 'wearable', 'skydiving', 'tactical', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'tactical_olive', 'alpine_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasReserveBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Drop Rig', values: { colorway: 'rescue_orange', strapMode: 'worn', packWidth: 1.0, openAmount: 0.0, hasReserveBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'tactical_olive', strapMode: 'tucked', packWidth: 0.85, openAmount: 0.0, hasReserveBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Alpine Rig', values: { colorway: 'alpine_cobalt', strapMode: 'worn', packWidth: 1.2, openAmount: 0.4, hasReserveBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Drop Open', values: { colorway: 'rescue_orange', strapMode: 'worn', packWidth: 1.0, openAmount: 0.8, hasReserveBeacon: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tactical Deployed', values: { colorway: 'tactical_olive', strapMode: 'tucked', packWidth: 1.1, openAmount: 0.6, hasReserveBeacon: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['skydiver_helmet', 'tactical_altimeter', 'rescue_flare_pack', 'aviator_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'tactical_olive', 'alpine_cobalt'], 'rescue_orange');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packWidth = clamp(options.packWidth, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasReserveBeacon = options.hasReserveBeacon !== undefined ? Boolean(options.hasReserveBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packWidth, openAmount, hasReserveBeacon, nightMode, scale: S });

    const PALETTES = {
        rescue_orange: { primary: '#D95B2B', trim: '#2E333B', canopy: '#FFF6E5', accent: '#F2B705', strobe: '#FF9E2C', steel: '#B8C4D0', brass: '#D4A24C' },
        tactical_olive: { primary: '#495D42', trim: '#2B302C', canopy: '#D4C29A', accent: '#C93B4B', strobe: '#00E5FF', steel: '#7D8792', brass: '#B68F46' },
        alpine_cobalt: { primary: '#2F6FD6', trim: '#263244', canopy: '#F46A4E', accent: '#FF9E2C', strobe: '#00E5FF', steel: '#C2CEDB', brass: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const packW = 0.34 * S * packWidth;
    const packH = 0.48 * S;
    const packD = 0.165 * S;
    const lowerH = packH * 0.66;
    const upperH = packH * 0.34;
    const swayPivotY = 0.16 * S;
    const swayPivotZ = Math.max(0.018 * S, (clr.backClearZ || 0.018) * S);
    const bodyCenterY = -0.15 * S;
    const bodyCenterZ = packD * 0.5 + 0.014 * S;
    const strapHalfW = Math.min(packW * 0.36, (clr.torsoHalfW || 0.165) * S * 0.84);

    const L = strictLayout({
        S, packW, packH, packD, lowerH, upperH,
        swayPivotY, swayPivotZ, bodyCenterY, bodyCenterZ, strapHalfW,
        bayCenterY: bodyCenterY + lowerH * 0.5 + upperH * 0.42,
        lowerCenterY: bodyCenterY - upperH * 0.48,
        flapHingeY: bodyCenterY + packH * 0.46,
        flapHingeZ: bodyCenterZ - packD * 0.42,
        flapThick: 0.036 * S,
        ripcordX: packW * 0.5 + 0.012 * S,
        ripcordY: bodyCenterY + 0.02 * S,
        beaconX: -packW * 0.5 - 0.026 * S,
        beaconY: bodyCenterY + 0.04 * S,
        rGrommet: 0.015 * S,
        rRivet: 0.008 * S,
        rBeacon: 0.022 * S,
        rDial: 0.032 * S,
        rHackey: 0.024 * S
    });

    const matPrimary = makeMat('mat_pack_primary', 'primary_surface', { color: pal.primary, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matPadding = makeMat('mat_pack_padding', 'cloth_accent', { color: '#3A414A', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopy = makeMat('mat_canopy_inner', 'cloth_accent', { color: pal.canopy, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_ripcord_accent', 'secondary_trim', { color: pal.accent, roughness: 0.42, metalness: 0.04 });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matStrobe = makeMat('mat_strobe_glow', 'emissive_core', {
        color: pal.strobe, roughness: 0.12, metalness: 0.12,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.6 : 0.22,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.22, nightEmissive: pal.strobe, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matGlass = makeMat('mat_altimeter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false
    });

    const stencilDecalMat = makeCanvasDecal('decal_pack_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22272E';
        ctx.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.024;
        ctx.strokeRect(w * 0.09, h * 0.12, w * 0.82, h * 0.76);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.28, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRBORNE', w * 0.5, h * 0.60, w * 0.74);
        ctx.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx.fillStyle = pal.accent;
        ctx.fillText('CHUTE-01 // MAX 140KG', w * 0.5, h * 0.78, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02 });

    const hazardDecalMat = makeCanvasDecal('decal_flap_warning', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(w * 0.05, h * 0.12, w * 0.90, h * 0.76);
        ctx.fillStyle = '#F2B705';
        for (let i = 0; i < 6; i++) {
            const x0 = w * (0.08 + i * 0.145);
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.16);
            ctx.lineTo(x0 + w * 0.07, h * 0.16);
            ctx.lineTo(x0 + w * 0.03, h * 0.36);
            ctx.lineTo(x0 - w * 0.04, h * 0.36);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE CHUTE', w * 0.5, h * 0.64, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.66, metalness: 0.02 });

    const dialDecalMat = makeCanvasDecal('decal_altimeter_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.35);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALT FT', cx, cy + r * 0.38, r * 1.1);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.04,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.06, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        if (matByName.mat_pack_primary) matByName.mat_pack_primary.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_canopy_inner) matByName.mat_canopy_inner.color.set(p.canopy);
        if (matByName.mat_ripcord_accent) matByName.mat_ripcord_accent.color.set(p.accent);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_strobe_glow) {
            matByName.mat_strobe_glow.color.set(p.strobe);
            setDayEmissive(matByName.mat_strobe_glow, p.strobe, 0.22);
            setNightEmissive(matByName.mat_strobe_glow, p.strobe, 1.6);
        }
    });

    // --- 1. Stationary Back-Mount Lumbar Pad & Harness Straps (animGroup) ---
    const backPad = markNamedPart(makeMesh('harness_back_pad', makeRoundedBox(L.packW * 0.88, L.packH * 0.88, 0.028 * S, 0.012 * S, 2, 2.4), matPadding));
    backPad.position.set(0, L.swayPivotY + L.bodyCenterY, 0.016 * S);
    animGroup.add(backPad);

    for (const [sideIdx, sx] of [-1, 1].entries()) {
        const tag = sideIdx === 0 ? 'l' : 'r';
        const topClasp = makeMesh(`mount_clasp_top_${tag}`, makeRoundedBox(0.052 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.3), matSteel);
        topClasp.position.set(sx * L.strapHalfW, L.swayPivotY + 0.02 * S, 0.022 * S);
        const botClasp = makeMesh(`mount_clasp_bot_${tag}`, makeRoundedBox(0.052 * S, 0.040 * S, 0.024 * S, 0.008 * S, 2, 2.3), matSteel);
        botClasp.position.set(sx * L.strapHalfW, L.swayPivotY + L.bodyCenterY - L.packH * 0.34, 0.022 * S);
        animGroup.add(topClasp, botClasp);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sx * L.strapHalfW, L.swayPivotY + 0.02 * S, 0.018 * S],
                [sx * L.strapHalfW, L.swayPivotY + L.bodyCenterY - L.packH * 0.34, 0.018 * S],
                { mode: 'over_shoulder', strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: true }
            );
            animGroup.add(markNamedPart(makeMesh(`harness_shoulder_strap_${tag}`, strapGeo, matTrim)));
        } else {
            const tuckedLoop = makeMesh(`tucked_strap_loop_${tag}`, makeTaperedTube([
                [sx * L.strapHalfW, L.swayPivotY + 0.02 * S, 0.024 * S],
                [sx * (L.strapHalfW + 0.018 * S), L.swayPivotY - 0.07 * S, 0.014 * S],
                [sx * L.strapHalfW, L.swayPivotY + L.bodyCenterY - L.packH * 0.34, 0.024 * S]
            ], [0.018 * S, 0.018 * S, 0.018 * S], 10, 6, { profile: 'strap', aspect: 0.45 }), matTrim);
            animGroup.add(tuckedLoop);
        }
    }

    if (strapMode === 'worn') {
        const chestBandGeo = makeTorsoConformedStrap(
            clr,
            [L.strapHalfW, L.swayPivotY - 0.02 * S, 0.018 * S],
            [-L.strapHalfW, L.swayPivotY - 0.14 * S, 0.018 * S],
            { mode: 'cross_chest', strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: true }
        );
        animGroup.add(markNamedPart(makeMesh('harness_chest_stabilizer', chestBandGeo, matAccent)));
    }

    // --- 2. Articulated Main Pack Body (pack_sway_pivot) ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const lowerBody = markNamedPart(makeMesh(
        'pack_main_container',
        makeRoundedBox(L.packW, L.lowerH, L.packD, 0.032 * S, { segments: 3, smoothness: 2.45, taper: 1.04 }),
        matPrimary
    ));
    lowerBody.position.set(0, L.lowerCenterY, L.bodyCenterZ);
    packSwayPivot.add(lowerBody);

    const upperBay = markNamedPart(makeMesh(
        'pack_reserve_bay',
        makeRecessedPanel(L.packW * 0.94, L.upperH, L.packD * 0.92, 0.024 * S, L.upperH * 0.72, 0.014 * S, { upAxis: '+y' }),
        matPrimary
    ));
    upperBay.position.set(0, L.bayCenterY, L.bodyCenterZ - 0.004 * S);
    packSwayPivot.add(upperBay);

    // Folded nylon canopy pleats + coiled pilot chute inside the recessed reserve bay
    for (let i = 0; i < 3; i++) {
        const zOff = (i - 1) * (L.packD * 0.20);
        const pleat = makeMesh(
            `packed_canopy_pleat_${i + 1}`,
            makeRoundedBox(L.packW * 0.72, L.upperH * 0.56, L.packD * 0.22, 0.014 * S, 2, 2.5),
            i === 1 ? matAccent : matCanopy
        );
        pleat.position.set(0, L.bayCenterY + 0.008 * S, L.bodyCenterZ - 0.004 * S + zOff);
        pleat.rotation.z = (i - 1) * 0.05;
        packSwayPivot.add(pleat);
    }

    const pilotCap = makeMesh(
        'reserve_pilot_chute_cap',
        makeLatheProfile([
            [0, 0], [0.055 * S, 0.004 * S], [0.062 * S, 0.016 * S], [0.048 * S, 0.028 * S], [0, 0.032 * S]
        ], 16),
        matSteel
    );
    pilotCap.position.set(0, L.bayCenterY + L.upperH * 0.24, L.bodyCenterZ - 0.004 * S);
    packSwayPivot.add(pilotCap);

    // Side compression gussets & vertical/horizontal exterior webbing straps
    for (const [sideIdx, sx] of [-1, 1].entries()) {
        const tag = sideIdx === 0 ? 'l' : 'r';
        const gusset = makeMesh(
            `pack_side_gusset_${tag}`,
            makeRoundedBox(0.026 * S, L.packH * 0.76, L.packD * 0.72, 0.010 * S, 2, 2.3),
            matTrim
        );
        gusset.position.set(sx * (L.packW * 0.49), L.bodyCenterY, L.bodyCenterZ);
        packSwayPivot.add(gusset);

        const vStrap = makeMesh(
            `pack_v_webbing_${tag}`,
            makeRoundedBox(0.036 * S, L.lowerH * 0.94, L.packD + 0.018 * S, 0.008 * S, 2, 2.2),
            matTrim
        );
        vStrap.position.set(sx * L.packW * 0.28, L.lowerCenterY, L.bodyCenterZ);
        packSwayPivot.add(vStrap);

        const buckle = makeMesh(
            `pack_cinch_buckle_${tag}`,
            makeRoundedBox(0.048 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.3),
            matSteel
        );
        buckle.position.set(sx * L.packW * 0.28, L.lowerCenterY + L.lowerH * 0.22, L.bodyCenterZ + L.packD * 0.5 + 0.012 * S);
        packSwayPivot.add(buckle);

        const brassRivet = makeMesh(
            `pack_rivet_${tag}`,
            new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8),
            matBrass
        );
        brassRivet.rotation.x = Math.PI * 0.5;
        brassRivet.position.set(sx * L.packW * 0.28, L.lowerCenterY - L.lowerH * 0.34, L.bodyCenterZ + L.packD * 0.5 + 0.012 * S);
        packSwayPivot.add(brassRivet);
    }

    const crossBand = makeMesh(
        'pack_cross_webbing',
        makeRoundedBox(L.packW + 0.016 * S, 0.042 * S, L.packD + 0.022 * S, 0.008 * S, 2, 2.2),
        matTrim
    );
    crossBand.position.set(0, L.lowerCenterY - L.lowerH * 0.24, L.bodyCenterZ);
    packSwayPivot.add(crossBand);

    // Bottom pilot-chute throwout pouch + chunky pull hackey ball
    const bottomPouch = markNamedPart(makeMesh(
        'pilot_throwout_pouch',
        makeRoundedBox(L.packW * 0.68, 0.068 * S, L.packD * 0.78, 0.020 * S, 2, 2.4),
        matTrim
    ));
    bottomPouch.position.set(0, L.lowerCenterY - L.lowerH * 0.5 - 0.022 * S, L.bodyCenterZ);
    packSwayPivot.add(bottomPouch);

    const hackeyBall = makeMesh(
        'pilot_pull_hackey',
        makeSmoothBlob(L.rHackey, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 11 }),
        matAccent
    );
    hackeyBall.position.set(L.packW * 0.35, L.lowerCenterY - L.lowerH * 0.5 - 0.026 * S, L.bodyCenterZ + 0.02 * S);
    packSwayPivot.add(hackeyBall);

    // Main outer (+Z) stencil decal
    mountSurfaceDecal('pack_stencil_decal', lowerBody, stencilDecalMat, [L.packW * 0.56, L.lowerH * 0.44], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });

    // --- 3. Asymmetric +X Ripcord D-Ring Handle (ripcord_pivot) ---
    const ripPocket = makeMesh(
        'ripcord_housing_pocket',
        makeRoundedBox(0.032 * S, 0.11 * S, 0.046 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    ripPocket.position.set(L.ripcordX - 0.006 * S, L.ripcordY + 0.03 * S, L.bodyCenterZ + 0.018 * S);
    packSwayPivot.add(ripPocket);

    const ripCable = makeMesh(
        'ripcord_cable_conduit',
        makeTaperedTube([
            [L.ripcordX - 0.006 * S, L.ripcordY + 0.07 * S, L.bodyCenterZ + 0.018 * S],
            [L.ripcordX - 0.012 * S, L.bayCenterY + 0.01 * S, L.bodyCenterZ + 0.012 * S],
            [L.packW * 0.34, L.bayCenterY + 0.03 * S, L.bodyCenterZ + 0.018 * S]
        ], [0.008 * S, 0.008 * S, 0.007 * S], 10, 6),
        matSteel
    );
    packSwayPivot.add(ripCable);

    const ripcordPivot = markNamedPart(mountPivotAtLocal('ripcord_pivot', packSwayPivot, [L.ripcordX, L.ripcordY, L.bodyCenterZ + 0.022 * S], {
        role: 'ripcord_handle', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-35, 25] }
    }));
    const ripHandleLoop = makeMesh(
        'ripcord_d_ring',
        makeTaperedTube([
            [0, 0.01 * S, -0.022 * S],
            [0.038 * S, -0.026 * S, -0.024 * S],
            [0.042 * S, -0.068 * S, 0],
            [0.038 * S, -0.026 * S, 0.024 * S],
            [0, 0.01 * S, 0.022 * S]
        ], 0.009 * S, 16, 8),
        matAccent
    );
    const ripGripBar = makeMesh(
        'ripcord_grip_bar',
        makeRoundedBox(0.020 * S, 0.018 * S, 0.056 * S, 0.006 * S, 2, 2.3),
        matSteel
    );
    ripGripBar.position.set(0.040 * S, -0.064 * S, 0);
    ripcordPivot.add(ripHandleLoop, ripGripBar);

    // --- 4. Asymmetric -X Emergency Beacon & Altimeter Pod (hasReserveBeacon) ---
    if (hasReserveBeacon) {
        const podGroup = makeGroup('reserve_beacon_pod');
        podGroup.position.set(L.beaconX, L.beaconY, L.bodyCenterZ);
        packSwayPivot.add(podGroup);

        const podBody = markNamedPart(makeMesh(
            'beacon_pod_housing',
            makeRoundedBox(0.064 * S, 0.145 * S, 0.078 * S, 0.016 * S, 2, 2.4),
            matTrim
        ));
        podGroup.add(podBody);

        const podBracket = makeMesh(
            'beacon_pod_bracket',
            makeRoundedBox(0.036 * S, 0.11 * S, 0.056 * S, 0.008 * S, 2, 2.2),
            matSteel
        );
        podBracket.position.set(0.024 * S, 0, 0);
        podGroup.add(podBracket);

        const strobeBase = makeMesh(
            'beacon_strobe_collar',
            makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.014 * S], [L.rBeacon * 0.95, 0.020 * S], [0, 0.020 * S]], 14),
            matBrass
        );
        strobeBase.position.set(-0.004 * S, 0.068 * S, 0.006 * S);
        podGroup.add(strobeBase);

        const strobeDome = markNamedPart(makeMesh(
            'beacon_strobe_dome',
            makeLatheProfile([
                [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.018 * S],
                [L.rBeacon * 0.72, 0.034 * S], [L.rBeacon * 0.34, 0.042 * S], [0, 0.044 * S]
            ], 14),
            matStrobe,
            false
        ));
        strobeDome.position.set(-0.004 * S, 0.084 * S, 0.006 * S);
        podGroup.add(strobeDome);

        const whipAntenna = makeMesh(
            'beacon_whip_antenna',
            makeTaperedTube([
                [-0.004 * S, 0.062 * S, -0.022 * S],
                [-0.012 * S, 0.15 * S, -0.026 * S],
                [-0.024 * S, 0.23 * S, -0.034 * S]
            ], [0.006 * S, 0.0045 * S, 0.003 * S], 10, 6),
            matSteel
        );
        podGroup.add(whipAntenna);

        const dialBezel = makeMesh(
            'altimeter_bezel',
            makeLatheProfile([[0, 0], [L.rDial * 1.14, 0], [L.rDial * 1.14, 0.016 * S], [L.rDial * 1.02, 0.020 * S], [0, 0.020 * S]], 18),
            matBrass
        );
        dialBezel.rotation.x = Math.PI * 0.5;
        dialBezel.position.set(-0.004 * S, -0.012 * S, 0.034 * S);
        podGroup.add(dialBezel);

        const dialFace = makeMesh(
            'altimeter_dial_core',
            new THREE.CylinderGeometry(L.rDial * 0.96, L.rDial * 0.96, 0.006 * S, 18),
            matTrim
        );
        dialFace.rotation.x = Math.PI * 0.5;
        dialFace.position.set(-0.004 * S, -0.012 * S, 0.046 * S);
        podGroup.add(dialFace);

        mountSurfaceDecal('altimeter_dial_decal', dialFace, dialDecalMat, [L.rDial * 1.72, L.rDial * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
        });

        const dialGlass = makeMesh(
            'altimeter_glass_lens',
            makeLatheProfile([[0, 0], [L.rDial * 0.98, 0], [L.rDial * 0.85, 0.008 * S], [0, 0.011 * S]], 16),
            matGlass,
            false
        );
        dialGlass.rotation.x = Math.PI * 0.5;
        dialGlass.position.set(-0.004 * S, -0.012 * S, 0.050 * S);
        podGroup.add(dialGlass);
    }

    // --- 5. Hinged Top Reserve Flap (flap_lid_pivot -> flap_lid_offset) ---
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * (Math.PI * 0.54), 0, 0] });

    const flapCap = markNamedPart(makeMesh(
        'reserve_flap_lid',
        makeRoundedBox(L.packW * 0.96, L.flapThick, L.packD * 0.98, 0.014 * S, 2, 2.4),
        matPrimary
    ));
    flapCap.position.set(0, L.flapThick * 0.5, L.packD * 0.42);
    flapLidOffset.add(flapCap);

    const flapFrontLip = makeMesh(
        'reserve_flap_lip',
        makeRoundedBox(L.packW * 0.72, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    flapFrontLip.position.set(0, -0.012 * S, L.packD * 0.90);
    flapLidOffset.add(flapFrontLip);

    const closingGrommet = makeMesh(
        'reserve_closing_grommet',
        makeLatheProfile([[0, 0], [L.rGrommet, 0], [L.rGrommet, 0.010 * S], [L.rGrommet * 0.78, 0.013 * S], [0, 0.013 * S]], 14),
        matBrass
    );
    closingGrommet.rotation.x = Math.PI * 0.5;
    closingGrommet.position.set(0, -0.014 * S, L.packD * 0.905);
    flapLidOffset.add(closingGrommet);

    const flapPullTab = makeMesh(
        'reserve_flap_pull_tab',
        makeRoundedBox(0.044 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.3),
        matAccent
    );
    flapPullTab.position.set(0, -0.046 * S, L.packD * 0.905);
    flapLidOffset.add(flapPullTab);

    mountSurfaceDecal('flap_warning_decal', flapCap, hazardDecalMat, [L.packW * 0.74, L.packD * 0.56], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bayCenterY + 0.01 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('top_stack', flapLidOffset, [0, L.flapThick + 0.004 * S, L.packD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_main', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.packW * 0.52, L.packH * 0.50, L.packD * 0.54],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_flap', type: 'box', parentNode: flapLidOffset,
        center: [0, L.flapThick * 0.5, L.packD * 0.42],
        halfExtents: [L.packW * 0.48, L.flapThick * 0.65, L.packD * 0.50],
        layer: 'equipment'
    });
    if (hasReserveBeacon) {
        addCollider({
            name: 'col_beacon_pod', type: 'box', parentNode: packSwayPivot,
            center: [L.beaconX, L.beaconY, L.bodyCenterZ],
            halfExtents: [0.042 * S, 0.095 * S, 0.048 * S],
            layer: 'equipment'
        });
    }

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