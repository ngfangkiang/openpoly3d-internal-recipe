// Asset: hydration_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-stylized trail hydration backpack with torso-conformed harness, articulated top bladder lid,
// internal translucent water reservoir, routed drinking hose with 90-degree bite valve, and asymmetric side flask.

export const meta = {
    id: 'hydration_backpack',
    name: 'Trail Hydration Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'hydration_gear'],
    sceneTags: ['backpack', 'hydration', 'outdoor', 'wearable', 'back_mount', 'trail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_teal', options: ['alpine_teal', 'trail_amber', 'stealth_slate'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideFlask: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Trail Hero', values: { colorway: 'alpine_teal', strapMode: 'worn', packDepth: 1.0, openAmount: 0.0, hasSideFlask: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'alpine_teal', strapMode: 'tucked', packDepth: 0.8, openAmount: 0.0, hasSideFlask: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Full Load', values: { colorway: 'trail_amber', strapMode: 'worn', packDepth: 1.25, openAmount: 0.0, hasSideFlask: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Trail Beacon', values: { colorway: 'stealth_slate', strapMode: 'worn', packDepth: 1.05, openAmount: 0.2, hasSideFlask: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Bladder Refill', values: { colorway: 'trail_amber', strapMode: 'tucked', packDepth: 1.15, openAmount: 0.6, hasSideFlask: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['trail_compass_watch', 'insulated_hiking_flask', 'adventure_ranger_hat', 'tactical_belt_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_teal', 'trail_amber', 'stealth_slate'], 'alpine_teal');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packDepth = clamp(options.packDepth, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideFlask = options.hasSideFlask !== undefined ? Boolean(options.hasSideFlask) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packDepth, openAmount, hasSideFlask, nightMode, scale: S });

    const PALETTES = {
        alpine_teal: { primary: '#2D8A8A', trim: '#2E353D', webbing: '#4A5560', cord: '#FF9E2C', flask: '#D4A24C', beacon: '#00E5FF', badgeBg: '#1F3A3D' },
        trail_amber: { primary: '#C96A2B', trim: '#3B342E', webbing: '#5A4A3A', cord: '#FFF6E5', flask: '#3B8C5A', beacon: '#FF9E2C', badgeBg: '#3D2719' },
        stealth_slate: { primary: '#49535E', trim: '#23282E', webbing: '#363E47', cord: '#00E5FF', flask: '#B8C4D0', beacon: '#FF3B6B', badgeBg: '#1E242B' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_teal;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.012 * S, (clr.mountZ || 0.012) * S),
        padW: 0.25 * S,
        padH: 0.40 * S,
        padD: 0.024 * S,
        packW: 0.29 * S,
        packH: 0.44 * S,
        packD: 0.145 * S * packDepth,
        swayY: 0.14 * S,
        packCenterLocalY: -0.15 * S,
        packBackLocalZ: 0.014 * S,
        bayW: 0.23 * S,
        bayH: 0.056 * S,
        bayD: 0.112 * S * packDepth,
        lidW: 0.275 * S,
        lidH: 0.062 * S,
        lidD: 0.152 * S * packDepth,
        frontPocketW: 0.215 * S,
        frontPocketH: 0.255 * S,
        frontPocketD: 0.056 * S * packDepth,
        strapX: Math.min(0.115 * S, Math.max(0.088 * S, (clr.torsoHalfW || 0.15) * 0.68 * S)),
        strapLowX: Math.min(0.132 * S, Math.max(0.102 * S, (clr.torsoHalfW || 0.15) * 0.78 * S)),
        rHose: 0.0095 * S,
        rValve: 0.013 * S,
        rFlask: 0.040 * S,
        flaskH: 0.175 * S,
        rCap: 0.024 * S
    });

    const packTopLocalY = L.packCenterLocalY + L.packH * 0.5;
    const packBotLocalY = L.packCenterLocalY - L.packH * 0.5;
    const packCenterLocalZ = L.packBackLocalZ + L.packD * 0.5;
    const packFrontLocalZ = L.packBackLocalZ + L.packD;

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.primary, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matCord = makeMat('mat_bungee_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.62, metalness: 0.04, microKind: 'cloth'
    });
    const matBuckle = makeMat('mat_polymer_buckle', 'secondary_trim', {
        color: '#2B3036', roughness: 0.44, metalness: 0.05
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlask = makeMat('mat_flask_body', 'metal_hardware', {
        color: pal.flask, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBladder = makeMat('mat_bladder_tpu', 'glass_clear', {
        color: '#7CE0F4', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matWaterCore = makeMat('mat_water_core', 'emissive_core', {
        color: '#24B8E6', roughness: 0.16, metalness: 0.06,
        emissive: '#00C8FF', emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: '#00C8FF', dayEmissiveIntensity: 0.08, nightEmissive: '#00C8FF', nightEmissiveIntensity: 0.45
    });
    const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTrailBadge = makeCanvasDecal('mat_trail_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(12, 12, w - 24, h - 24, 24);
        ctx.fill();
        ctx.strokeStyle = pal.cord;
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.quadraticCurveTo(w * 0.66, 98, w * 0.62, 126);
        ctx.arc(w * 0.5, 126, w * 0.12, 0, Math.PI, false);
        ctx.quadraticCurveTo(w * 0.34, 98, w * 0.5, 44);
        ctx.fill();

        ctx.fillStyle = pal.beacon;
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('2.5L H2O', w * 0.5, 198, w - 52);

        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ALPINE HYDRO', w * 0.5, 228, w - 56);
    }, {
        width: 256, height: 256, roughness: 0.58, metalness: 0.04, transparent: true, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_teal;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.webbing);
        if (matByName.mat_bungee_cord) matByName.mat_bungee_cord.color.set(p.cord);
        if (matByName.mat_flask_body) matByName.mat_flask_body.color.set(p.flask);
        if (matByName.mat_safety_beacon) {
            matByName.mat_safety_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_safety_beacon, p.beacon, 0.22);
            setNightEmissive(matByName.mat_safety_beacon, p.beacon, 1.55);
        }
        if (matByName.mat_water_core) {
            setDayEmissive(matByName.mat_water_core, '#00C8FF', 0.08);
            setNightEmissive(matByName.mat_water_core, '#00C8FF', 0.45);
        }
    });

    // ---- 1. Backplate Air-Mesh Pad & Harness Straps (Mounted on animGroup) ----
    const backPad = markNamedPart(makeMesh('back_airmesh_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.010 * S, 2, 2.4), matTrim));
    backPad.position.set(0, L.swayY + L.packCenterLocalY, L.mountZ);
    animGroup.add(backPad);

    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn < 0 ? 'l' : 'r';
        const padRib = makeMesh(`back_foam_rib_${sideTag}`, makeRoundedBox(0.068 * S, L.padH * 0.82, 0.016 * S, 0.007 * S, 2, 2.3), matWebbing);
        padRib.position.set(sideSgn * 0.072 * S, L.swayY + L.packCenterLocalY, L.mountZ - 0.006 * S);
        animGroup.add(padRib);

        const topAnchor = makeMesh(`strap_anchor_top_${sideTag}`, makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.2), matBuckle);
        topAnchor.position.set(sideSgn * L.strapX, L.swayY + packTopLocalY - 0.042 * S, L.mountZ + 0.010 * S);
        const botAnchor = makeMesh(`strap_anchor_bot_${sideTag}`, makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.2), matBuckle);
        botAnchor.position.set(sideSgn * L.strapLowX, L.swayY + packBotLocalY + 0.048 * S, L.mountZ + 0.010 * S);
        animGroup.add(topAnchor, botAnchor);

        if (strapMode === 'worn') {
            const startPt = [sideSgn * L.strapX, L.swayY + packTopLocalY - 0.042 * S, L.mountZ + 0.012 * S];
            const endPt = [sideSgn * L.strapLowX, L.swayY + packBotLocalY + 0.048 * S, L.mountZ + 0.012 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${sideTag}`, strapGeo, matWebbing)));

            const chestRing = makeMesh(`strap_dring_${sideTag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.2), matMetal);
            chestRing.position.set(sideSgn * L.strapX, L.swayY + packTopLocalY - 0.056 * S, L.mountZ + 0.016 * S);
            animGroup.add(chestRing);
        } else {
            const tuckedLoop = makeMesh(`tucked_strap_loop_${sideTag}`, makeTaperedTube([
                [sideSgn * L.strapX, L.swayY + packTopLocalY - 0.046 * S, L.mountZ + 0.006 * S],
                [sideSgn * (L.strapX + 0.018 * S), L.swayY + L.packCenterLocalY + 0.06 * S, L.mountZ - 0.008 * S],
                [sideSgn * (L.strapLowX + 0.012 * S), L.swayY + L.packCenterLocalY - 0.08 * S, L.mountZ - 0.008 * S],
                [sideSgn * L.strapLowX, L.swayY + packBotLocalY + 0.048 * S, L.mountZ + 0.006 * S]
            ], [0.018 * S, 0.019 * S, 0.019 * S, 0.018 * S], 12, 8, { profile: 'strap', aspect: 0.42 }), matWebbing);
            const keeperBand = makeMesh(`tucked_keeper_${sideTag}`, makeRoundedBox(0.046 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2), matBuckle);
            keeperBand.position.set(sideSgn * (L.strapX + 0.012 * S), L.swayY + L.packCenterLocalY, L.mountZ - 0.002 * S);
            animGroup.add(tuckedLoop, keeperBand);
        }
    }

    if (strapMode === 'worn') {
        const hipBeltL = makeMesh('hip_stabilizer_l', makeRoundedBox(0.058 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.3), matTrim);
        hipBeltL.position.set(-L.strapLowX - 0.022 * S, L.swayY + packBotLocalY + 0.052 * S, L.mountZ + 0.012 * S);
        const hipBeltR = makeMesh('hip_stabilizer_r', makeRoundedBox(0.058 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.3), matTrim);
        hipBeltR.position.set(L.strapLowX + 0.022 * S, L.swayY + packBotLocalY + 0.052 * S, L.mountZ + 0.012 * S);
        animGroup.add(hipBeltL, hipBeltR);
    }

    // ---- 2. Articulated Pack Sway Pivot & Primary Contoured Body ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ + 0.010 * S], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainBody = markNamedPart(makeMesh('pack_main_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.036 * S, { segments: 2, smoothness: 2.45, taper: 0.88, taperAnchor: 'bottom' }), matFabric));
    mainBody.position.set(0, L.packCenterLocalY, packCenterLocalZ);
    packSwayPivot.add(mainBody);

    const lumbarBoot = markNamedPart(makeMesh('pack_lumbar_boot', makeRoundedBox(L.packW + 0.014 * S, 0.105 * S, L.packD + 0.014 * S, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.96, taperAnchor: 'bottom' }), matTrim));
    lumbarBoot.position.set(0, packBotLocalY + 0.048 * S, packCenterLocalZ);
    packSwayPivot.add(lumbarBoot);

    // ---- 3. Top Recessed Bladder Bay & Translucent Hydration Reservoir ----
    const bladderBay = markNamedPart(makeMesh('bladder_recess_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.022 * S, L.bayH * 0.72, 0.006 * S, { upAxis: '+y' }), matTrim));
    bladderBay.position.set(0, packTopLocalY + L.bayH * 0.14, packCenterLocalZ);
    packSwayPivot.add(bladderBay);

    const bladderShell = markNamedPart(makeMesh('hydration_bladder_shell', makeRoundedBox(L.bayW * 0.76, 0.072 * S, L.bayD * 0.68, 0.016 * S, 2, 2.5), matBladder));
    bladderShell.position.set(0, packTopLocalY + 0.008 * S, packCenterLocalZ);
    const waterCore = makeMesh('hydration_water_core', makeRoundedBox(L.bayW * 0.64, 0.052 * S, L.bayD * 0.54, 0.012 * S, 2, 2.4), matWaterCore);
    waterCore.position.set(0, packTopLocalY + 0.004 * S, packCenterLocalZ);
    packSwayPivot.add(waterCore, bladderShell);

    const capProfile = [
        [0, 0], [L.rCap * 1.12, 0], [L.rCap * 1.12, 0.014 * S],
        [L.rCap * 0.96, 0.018 * S], [L.rCap * 0.96, 0.032 * S],
        [L.rCap * 0.78, 0.036 * S], [0, 0.036 * S]
    ];
    const fillCap = markNamedPart(makeMesh('bladder_fill_cap', makeLatheProfile(capProfile, 14), matBuckle));
    fillCap.position.set(0.022 * S, packTopLocalY + 0.028 * S, packCenterLocalZ);
    packSwayPivot.add(fillCap);

    // ---- 4. Articulated Top Flap Lid (Hinged at Upper-Rear Rim) ----
    const lidHingeY = packTopLocalY + L.bayH * 0.52;
    const lidHingeZ = L.packBackLocalZ + 0.014 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));

    const lidOpenRad = -openAmount * (100 * Math.PI / 180);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [lidOpenRad, 0, 0] });

    const lidCrown = markNamedPart(makeMesh('flap_lid_crown', makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.024 * S, { segments: 2, smoothness: 2.5, taper: 0.90, taperAnchor: 'bottom' }), matFabric));
    lidCrown.position.set(0, L.lidH * 0.36, L.lidD * 0.5 - 0.006 * S);
    flapLidOffset.add(lidCrown);

    const lidZipHood = makeMesh('flap_lid_zip_trim', makeRoundedBox(L.lidW * 0.84, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.2), matTrim);
    lidZipHood.position.set(0, L.lidH * 0.42, L.lidD - 0.004 * S);
    const lidPullTab = makeMesh('flap_lid_zip_pull', makeRoundedBox(0.014 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.1), matCord);
    lidPullTab.position.set(0.055 * S, L.lidH * 0.28, L.lidD + 0.008 * S);
    flapLidOffset.add(lidZipHood, lidPullTab);

    const grabHandle = markNamedPart(makeMesh('top_grab_handle', makeTaperedTube([
        [-0.056 * S, L.lidH * 0.72, 0.032 * S],
        [-0.044 * S, L.lidH * 1.18, 0.036 * S],
        [0, L.lidH * 1.28, 0.038 * S],
        [0.044 * S, L.lidH * 1.18, 0.036 * S],
        [0.056 * S, L.lidH * 0.72, 0.032 * S]
    ], [0.011 * S, 0.012 * S, 0.013 * S, 0.012 * S, 0.011 * S], 12, 8, { profile: 'strap', aspect: 0.55 }), matWebbing));
    flapLidOffset.add(grabHandle);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const claspTongue = makeMesh(`lid_clasp_tongue_${tag}`, makeRoundedBox(0.026 * S, 0.048 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBuckle);
        claspTongue.position.set(sgn * 0.072 * S, -0.006 * S, L.lidD - 0.002 * S);
        flapLidOffset.add(claspTongue);
    }

    // ---- 5. Front Organizer Pocket, Bungee Shock-Cord Web & Trail Badge Decal ----
    const frontPocket = markNamedPart(makeMesh('front_organizer_pocket', makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.022 * S, { segments: 2, smoothness: 2.4, taper: 0.92, taperAnchor: 'bottom' }), matFabric));
    frontPocket.position.set(0, L.packCenterLocalY - 0.038 * S, packFrontLocalZ + L.frontPocketD * 0.36);
    packSwayPivot.add(frontPocket);

    const frontZipBar = makeMesh('front_zip_guard', makeRoundedBox(L.frontPocketW * 0.86, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.2), matTrim);
    frontZipBar.position.set(0, L.packCenterLocalY + L.frontPocketH * 0.36 - 0.038 * S, packFrontLocalZ + L.frontPocketD * 0.82);
    const frontZipPull = makeMesh('front_zip_pull', makeRoundedBox(0.012 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.1), matMetal);
    frontZipPull.position.set(-0.045 * S, L.packCenterLocalY + L.frontPocketH * 0.36 - 0.054 * S, packFrontLocalZ + L.frontPocketD * 0.90);
    packSwayPivot.add(frontZipBar, frontZipPull);

    mountSurfaceDecal('trail_badge_decal', frontPocket, matTrailBadge, [0.088 * S, 0.088 * S], {
        face: '+z', surfaceOffset: 0.0048 * S, offsetUV: [0, 0.042 * S], conformToSurface: 'auto', parent: packSwayPivot
    });

    const cordZ = packFrontLocalZ + L.frontPocketD * 0.88;
    const cordYTop = L.packCenterLocalY - 0.045 * S;
    const cordYBot = L.packCenterLocalY - 0.140 * S;
    const cordX = L.frontPocketW * 0.38;

    const bungeeA = markNamedPart(makeMesh('bungee_cord_diag_a', makeTaperedTube([
        [-cordX, cordYTop, cordZ], [0, (cordYTop + cordYBot) * 0.5, cordZ + 0.012 * S], [cordX, cordYBot, cordZ]
    ], 0.0055 * S, 10, 6), matCord));
    const bungeeB = makeMesh('bungee_cord_diag_b', makeTaperedTube([
        [cordX, cordYTop, cordZ], [0, (cordYTop + cordYBot) * 0.5, cordZ + 0.018 * S], [-cordX, cordYBot, cordZ]
    ], 0.0055 * S, 10, 6), matCord);
    const cordToggle = makeMesh('bungee_cord_toggle', makeRoundedBox(0.024 * S, 0.026 * S, 0.020 * S, 0.007 * S, 2, 2.3), matBuckle);
    cordToggle.position.set(0, (cordYTop + cordYBot) * 0.5, cordZ + 0.016 * S);
    packSwayPivot.add(bungeeA, bungeeB, cordToggle);

    for (const [idx, pt] of [[-cordX, cordYTop], [cordX, cordYTop], [-cordX, cordYBot], [cordX, cordYBot]].entries()) {
        const eyelet = makeMesh(`bungee_anchor_${idx + 1}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.2), matTrim);
        eyelet.position.set(pt[0], pt[1], cordZ - 0.004 * S);
        packSwayPivot.add(eyelet);
    }

    // ---- 6. Side Compression Straps & Buckles (Both Sides) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const compStrap = makeMesh(`side_compression_strap_${tag}`, makeRoundedBox(0.016 * S, 0.026 * S, L.packD * 0.72, 0.005 * S, 2, 2.2), matWebbing);
        compStrap.position.set(sgn * (L.packW * 0.5 + 0.002 * S), L.packCenterLocalY + 0.068 * S, packCenterLocalZ);
        const compBuckle = makeMesh(`side_compression_buckle_${tag}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.042 * S, 0.006 * S, 2, 2.2), matBuckle);
        compBuckle.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.packCenterLocalY + 0.068 * S, packCenterLocalZ + 0.016 * S);
        packSwayPivot.add(compStrap, compBuckle);

        const frontBuckleBase = makeMesh(`front_clasp_socket_${tag}`, makeRoundedBox(0.030 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.2), matBuckle);
        frontBuckleBase.position.set(sgn * 0.072 * S, packTopLocalY - 0.046 * S, packFrontLocalZ + 0.008 * S);
        packSwayPivot.add(frontBuckleBase);
    }

    // ---- 7. Left-Side Hydration Drinking Hose, Bite Valve & Night Safety Beacon ----
    const hosePort = markNamedPart(makeMesh('hydration_hose_port', makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.3), matBuckle));
    hosePort.position.set(-L.packW * 0.44, packTopLocalY - 0.036 * S, L.packBackLocalZ + 0.036 * S);
    packSwayPivot.add(hosePort);

    const hosePts = [
        [-L.packW * 0.46, packTopLocalY - 0.036 * S, L.packBackLocalZ + 0.036 * S],
        [-L.packW * 0.56, packTopLocalY + 0.012 * S, L.packBackLocalZ + 0.042 * S],
        [-L.packW * 0.59, packTopLocalY - 0.048 * S, packCenterLocalZ + 0.018 * S],
        [-L.packW * 0.57, L.packCenterLocalY + 0.045 * S, packCenterLocalZ + 0.034 * S],
        [-L.packW * 0.55, L.packCenterLocalY - 0.045 * S, packCenterLocalZ + 0.028 * S],
        [-L.packW * 0.52, L.packCenterLocalY - 0.115 * S, packCenterLocalZ + 0.046 * S]
    ];
    const hoseTube = markNamedPart(makeMesh('hydration_drinking_hose', makeTaperedTube(hosePts, L.rHose, 20, 8), matTrim));
    packSwayPivot.add(hoseTube);

    const hoseClip = makeMesh('hydration_hose_clip', makeRoundedBox(0.036 * S, 0.028 * S, 0.028 * S, 0.006 * S, 2, 2.2), matCord);
    hoseClip.position.set(-L.packW * 0.53, L.packCenterLocalY - 0.045 * S, packCenterLocalZ + 0.026 * S);
    packSwayPivot.add(hoseClip);

    const valveGroup = makeGroup('bite_valve_assembly');
    valveGroup.position.set(-L.packW * 0.52, L.packCenterLocalY - 0.118 * S, packCenterLocalZ + 0.046 * S);
    const valveElbow = makeMesh('bite_valve_elbow', makeRoundedBox(0.024 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.3), matBuckle);
    const valveTipProfile = [
        [0, 0], [L.rValve * 0.85, 0], [L.rValve, 0.014 * S],
        [L.rValve * 0.88, 0.032 * S], [L.rValve * 0.58, 0.042 * S], [0, 0.042 * S]
    ];
    const valveTip = markNamedPart(makeMesh('bite_valve_mouthpiece', makeLatheProfile(valveTipProfile, 12), matCord));
    valveTip.rotation.x = Math.PI * 0.5;
    valveTip.position.set(0, -0.002 * S, 0.010 * S);
    valveGroup.add(valveElbow, valveTip);
    packSwayPivot.add(valveGroup);

    const beaconHousing = makeMesh('safety_beacon_housing', makeRoundedBox(0.022 * S, 0.095 * S, 0.030 * S, 0.006 * S, 2, 2.2), matBuckle);
    beaconHousing.position.set(-L.packW * 0.49, L.packCenterLocalY - 0.145 * S, packFrontLocalZ - 0.014 * S);
    const beaconLed = markNamedPart(makeMesh('safety_beacon_led', makeRoundedBox(0.016 * S, 0.074 * S, 0.018 * S, 0.005 * S, 2, 2.3), matBeacon, false));
    beaconLed.position.set(-L.packW * 0.502, L.packCenterLocalY - 0.145 * S, packFrontLocalZ - 0.008 * S);
    packSwayPivot.add(beaconHousing, beaconLed);

    // ---- 8. Asymmetric Right-Side Trail Flask & Mesh Sleeve (Toggled by hasSideFlask) ----
    if (hasSideFlask) {
        const flaskX = L.packW * 0.5 + L.rFlask * 0.84;
        const flaskBotY = packBotLocalY + 0.032 * S;
        const flaskZ = packCenterLocalZ + 0.008 * S;

        const meshSleeve = markNamedPart(makeMesh('side_flask_sleeve', makeRoundedBox(L.rFlask * 2.15, L.flaskH * 0.62, L.rFlask * 2.15, 0.018 * S, 2, 2.4), matTrim));
        meshSleeve.position.set(flaskX - 0.006 * S, flaskBotY + L.flaskH * 0.30, flaskZ);
        const sleeveCollar = makeMesh('side_flask_collar', makeRoundedBox(L.rFlask * 2.26, 0.018 * S, L.rFlask * 2.26, 0.007 * S, 2, 2.3), matCord);
        sleeveCollar.position.set(flaskX - 0.006 * S, flaskBotY + L.flaskH * 0.58, flaskZ);
        packSwayPivot.add(meshSleeve, sleeveCollar);

        const flaskProfile = [
            [0, 0], [L.rFlask * 0.88, 0], [L.rFlask, 0.014 * S],
            [L.rFlask, L.flaskH * 0.74], [L.rFlask * 0.72, L.flaskH * 0.86],
            [L.rFlask * 0.64, L.flaskH * 0.90], [0, L.flaskH * 0.90]
        ];
        const flaskBody = markNamedPart(makeMesh('side_trail_flask', makeLatheProfile(flaskProfile, 16), matFlask));
        flaskBody.position.set(flaskX, flaskBotY + 0.010 * S, flaskZ);
        const flaskLidProfile = [
            [0, 0], [L.rFlask * 0.70, 0], [L.rFlask * 0.70, 0.024 * S],
            [L.rFlask * 0.58, 0.030 * S], [0, 0.030 * S]
        ];
        const flaskLid = makeMesh('side_flask_lid', makeLatheProfile(flaskLidProfile, 14), matBuckle);
        flaskLid.position.set(flaskX, flaskBotY + 0.010 * S + L.flaskH * 0.88, flaskZ);
        packSwayPivot.add(flaskBody, flaskLid);

        const carabiner = makeMesh('side_flask_carabiner', makeTaperedTube([
            [L.packW * 0.48, flaskBotY + L.flaskH * 1.12, flaskZ],
            [flaskX + 0.008 * S, flaskBotY + L.flaskH * 1.10, flaskZ + 0.014 * S],
            [flaskX, flaskBotY + L.flaskH * 1.02, flaskZ],
            [L.packW * 0.48, flaskBotY + L.flaskH * 1.06, flaskZ - 0.010 * S],
            [L.packW * 0.48, flaskBotY + L.flaskH * 1.12, flaskZ]
        ], 0.0055 * S, 12, 6), matMetal);
        packSwayPivot.add(carabiner);

        addCollider({
            name: 'col_side_flask', type: 'box', parentNode: packSwayPivot,
            center: [flaskX, flaskBotY + L.flaskH * 0.5, flaskZ],
            halfExtents: [L.rFlask * 1.1, L.flaskH * 0.54, L.rFlask * 1.1],
            layer: 'equipment'
        });
    }

    // ---- 9. Standard Sockets & Physics Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapLidOffset, [0, L.lidH * 0.86, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', packSwayPivot, [0, packTopLocalY + 0.02 * S, packCenterLocalZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_pack_main', type: 'box', parentNode: packSwayPivot,
        center: [0, L.packCenterLocalY, packCenterLocalZ + 0.018 * S],
        halfExtents: [L.packW * 0.52, L.packH * 0.52, (L.packD + L.frontPocketD * 0.65) * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_lid', type: 'box', parentNode: flapLidOffset,
        center: [0, L.lidH * 0.42, L.lidD * 0.5],
        halfExtents: [L.lidW * 0.50, L.lidH * 0.52, L.lidD * 0.50],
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