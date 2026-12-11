// Asset: hiking_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'hiking_backpack',
    name: 'Expedition Hiking Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'camping_gear'],
    sceneTags: ['backpack', 'hiking', 'camping', 'outdoor', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_ranger', options: ['alpine_ranger', 'canyon_ochre', 'summit_cobalt'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasBedrollAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Trail Rig',
            values: { colorway: 'alpine_ranger', strapMode: 'worn', packHeightRatio: 1.0, openAmount: 0.0, hasBedrollAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Daypack',
            values: { colorway: 'alpine_ranger', strapMode: 'tucked', packHeightRatio: 0.8, openAmount: 0.0, hasBedrollAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Expedition',
            values: { colorway: 'canyon_ochre', strapMode: 'worn', packHeightRatio: 1.25, openAmount: 0.2, hasBedrollAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Camp Lantern',
            values: { colorway: 'summit_cobalt', strapMode: 'worn', packHeightRatio: 1.05, openAmount: 0.6, hasBedrollAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stowed Basecamp Pack',
            values: { colorway: 'canyon_ochre', strapMode: 'tucked', packHeightRatio: 1.15, openAmount: 0.4, hasBedrollAndLantern: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['camp_lantern_prop', 'trekking_poles', 'ranger_field_hat', 'camping_canteen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_ranger', 'canyon_ochre', 'summit_cobalt'], 'alpine_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packHeightRatio = clamp(options.packHeightRatio, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBedrollAndLantern = options.hasBedrollAndLantern !== undefined ? Boolean(options.hasBedrollAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packHeightRatio, openAmount, hasBedrollAndLantern, nightMode, scale: S });

    const PALETTES = {
        alpine_ranger: { canvas: '#3B8C5A', leather: '#5A3A22', bedroll: '#E2C285', pad: '#2E333B', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
        canyon_ochre: { canvas: '#C46835', leather: '#4B2E1A', bedroll: '#FFF6E5', pad: '#34312E', brass: '#D4A24C', steel: '#A8B2BC', glow: '#FF9E2C' },
        summit_cobalt: { canvas: '#2F6FD6', leather: '#4A3424', bedroll: '#C93B4B', pad: '#272D36', brass: '#D4A24C', steel: '#C2CDD8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        backClearZ: Math.max(0.020 * S, (clr.backClearZ || 0.022) * S),
        packW: 0.34 * S,
        packH: 0.44 * S * packHeightRatio,
        packD: 0.21 * S,
        backPadW: 0.30 * S,
        backPadH: 0.40 * S * packHeightRatio,
        backPadD: 0.028 * S,
        strapX: Math.min(0.115 * S, ((clr.torsoHalfW || 0.15) * 0.72) * S),
        lidH: 0.078 * S,
        lidW: 0.356 * S,
        lidD: 0.232 * S,
        pocketW: 0.24 * S,
        pocketH: 0.19 * S * Math.min(1.12, packHeightRatio),
        pocketD: 0.068 * S,
        rBedroll: 0.068 * S,
        bedrollLen: 0.36 * S,
        rCanteen: 0.044 * S,
        canteenH: 0.17 * S,
        rLantern: 0.036 * S,
        lanternH: 0.115 * S,
        rPole: 0.011 * S
    });

    const backPadZ = L.backClearZ + L.backPadD * 0.5;
    const swayPivotY = L.packH * 0.34;
    const swayPivotZ = L.backClearZ + L.backPadD - 0.006 * S;
    const bodyCenterY = -L.packH * 0.34;
    const bodyCenterZ = L.packD * 0.5 + 0.008 * S;
    const bodyTopY = bodyCenterY + L.packH * 0.5;
    const bodyBotY = bodyCenterY - L.packH * 0.5;

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matBedroll = makeMat('mat_pack_bedroll', 'cloth_accent', {
        color: pal.bedroll, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPad = makeMat('mat_pack_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_pack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCork = makeMat('mat_pack_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2A4236';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#E2C285';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.22, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.12, cy - r * 0.32);
        ctx.lineTo(cx + r * 0.18, cy + r * 0.08);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.66, cy + r * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.65, cy + r * 0.38);
        ctx.lineTo(cx + r * 0.65, cy + r * 0.38);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRAIL', cx, cy + r * 0.56, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.74, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_ranger;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_bedroll) matByName.mat_pack_bedroll.color.set(p.bedroll);
        if (matByName.mat_pack_pad) matByName.mat_pack_pad.color.set(p.pad);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_steel) matByName.mat_pack_steel.color.set(p.steel);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_core, p.glow, 0.20);
            setNightEmissive(matByName.mat_lantern_core, p.glow, 1.55);
        }
    });

    // ---- 1. Back Harness Plate & Shoulder Straps (on anim_root) ----
    const backPlate = markNamedPart(makeMesh('pack_back_frame', makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.014 * S, 2, 2.4), matLeather));
    backPlate.position.set(0, 0, backPadZ);
    animGroup.add(backPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const lumbarPad = makeMesh(`back_lumbar_pad_${tag}`, makeRoundedBox(0.088 * S, L.backPadH * 0.78, 0.022 * S, 0.010 * S, 2, 2.5), matPad);
        lumbarPad.position.set(sgn * L.backPadW * 0.28, -0.01 * S, L.backClearZ + 0.004 * S);
        animGroup.add(lumbarPad);

        const upperAnchor = [sgn * L.strapX, L.backPadH * 0.36, L.backClearZ + 0.006 * S];
        const lowerAnchor = [sgn * L.strapX, -L.backPadH * 0.34, L.backClearZ + 0.006 * S];

        const topDring = makeMesh(`strap_anchor_top_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        topDring.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2] + 0.004 * S);
        const botDring = makeMesh(`strap_anchor_bot_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        botDring.position.set(lowerAnchor[0], lowerAnchor[1], lowerAnchor[2] + 0.004 * S);
        animGroup.add(topDring, botDring);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, upperAnchor, lowerAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather));
            animGroup.add(strapMesh);
        } else {
            const tuckedGeo = makeTaperedTube([
                [upperAnchor[0], upperAnchor[1], upperAnchor[2]],
                [upperAnchor[0] * 0.88, 0.04 * S, L.backClearZ - 0.010 * S],
                [lowerAnchor[0], lowerAnchor[1], lowerAnchor[2]]
            ], [0.018 * S, 0.018 * S, 0.018 * S], 10, 6, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, -1] });
            const tuckedMesh = markNamedPart(makeMesh(`stowed_strap_${tag}`, tuckedGeo, matLeather));
            animGroup.add(tuckedMesh);
        }
        void idx;
    }

    // ---- 2. Main Pack Sway Pivot (strict -4 deg X cap prevents back clipping) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, swayPivotY, swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const packBody = markNamedPart(makeMesh('pack_main_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.036 * S, 3, 2.4, 0.92), matCanvas));
    packBody.position.set(0, bodyCenterY, bodyCenterZ);
    packSwayPivot.add(packBody);

    // Reinforced leather bottom boot (stepped proud by 0.008*S to prevent Z-fighting)
    const baseBootH = 0.095 * S;
    const baseBoot = markNamedPart(makeMesh('pack_leather_boot', makeRoundedBox(L.packW + 0.016 * S, baseBootH, L.packD + 0.016 * S, 0.026 * S, 2, 2.4), matLeather));
    baseBoot.position.set(0, bodyBotY + baseBootH * 0.45, bodyCenterZ);
    packSwayPivot.add(baseBoot);

    // Recessed openable top mouth & drawstring collar (visible when flap lid opens)
    const mouthRecess = makeMesh('pack_mouth_recess', makeRecessedPanel(L.packW * 0.84, 0.052 * S, L.packD * 0.78, 0.022 * S, 0.036 * S, 0.006 * S, { face: '+y' }), matPad);
    mouthRecess.position.set(0, bodyTopY - 0.016 * S, bodyCenterZ);
    packSwayPivot.add(mouthRecess);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.packD * 0.34, 0], [L.packD * 0.36, 0.026 * S], [L.packD * 0.28, 0.048 * S], [0, 0.048 * S]
    ], 14, [L.packW / L.packD * 0.84, 1, 0.86]);
    const collarMesh = makeMesh('pack_drawstring_collar', collarGeo, matBedroll);
    collarMesh.position.set(0, bodyTopY - 0.010 * S, bodyCenterZ);
    packSwayPivot.add(collarMesh);

    const innerScroll = makeMesh('pack_inner_bundle', makeRoundedBox(L.packW * 0.56, 0.046 * S, L.packD * 0.44, 0.016 * S, 2, 2.3), matCanvas);
    innerScroll.position.set(-0.02 * S, bodyTopY + 0.018 * S, bodyCenterZ + 0.006 * S);
    innerScroll.rotation.z = 0.06;
    packSwayPivot.add(innerScroll);

    // ---- 3. Front Cargo Pocket, Lash Straps, Beacon & Stitched Trail Patch ----
    const frontFaceZ = bodyCenterZ + L.packD * 0.5;
    const frontPocket = markNamedPart(makeMesh('pack_front_pocket', makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.020 * S, 2, 2.4), matCanvas));
    frontPocket.position.set(0, bodyCenterY - 0.055 * S, frontFaceZ + L.pocketD * 0.38);
    packSwayPivot.add(frontPocket);

    const pocketFlap = makeMesh('pack_pocket_flap', makeRoundedBox(L.pocketW + 0.012 * S, 0.038 * S, L.pocketD + 0.012 * S, 0.012 * S, 2, 2.5), matLeather);
    pocketFlap.position.set(0, bodyCenterY - 0.055 * S + L.pocketH * 0.44, frontFaceZ + L.pocketD * 0.38 + 0.004 * S);
    packSwayPivot.add(pocketFlap);

    const pocketClasp = makeMesh('pack_pocket_clasp', makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
    pocketClasp.position.set(0, bodyCenterY - 0.055 * S + L.pocketH * 0.30, frontFaceZ + L.pocketD * 0.88 + 0.006 * S);
    packSwayPivot.add(pocketClasp);

    mountSurfaceDecal('pack_trail_patch_decal', frontPocket, matPatchDecal, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.018 * S], conformToSurface: 'auto', parent: packSwayPivot
    });

    // Twin front leather lash straps & brass rivets
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const lashStrap = makeMesh(`front_lash_strap_${tag}`, makeRoundedBox(0.026 * S, L.packH * 0.72, 0.014 * S, 0.004 * S, 2, 2.3), matLeather);
        lashStrap.position.set(sgn * L.packW * 0.25, bodyCenterY + 0.04 * S, frontFaceZ + 0.006 * S);
        const lashBuckle = makeMesh(`front_lash_buckle_${tag}`, makeRoundedBox(0.034 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        lashBuckle.position.set(sgn * L.packW * 0.25, bodyCenterY + 0.07 * S, frontFaceZ + 0.012 * S);
        packSwayPivot.add(lashStrap, lashBuckle);
    }

    // Compact reflective/emissive safety trail beacon strip (localized < 5% area)
    const beaconMount = makeMesh('safety_beacon_housing', makeRoundedBox(0.076 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4), matPad);
    beaconMount.position.set(0, bodyCenterY + 0.085 * S, frontFaceZ + 0.008 * S);
    const beaconGlow = makeMesh('safety_beacon_strip', makeRoundedBox(0.058 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.3), matCore, false);
    beaconGlow.position.set(0, bodyCenterY + 0.085 * S, frontFaceZ + 0.014 * S);
    packSwayPivot.add(beaconMount, beaconGlow);

    // ---- 4. Asymmetric Side Gear: Left Canteen + Pole (-X) & Right Pouch + Lantern (+X) ----
    const leftSideX = -L.packW * 0.5;
    const canteenHolster = markNamedPart(makeMesh('side_canteen_holster', makeRoundedBox(0.078 * S, 0.14 * S, 0.11 * S, 0.018 * S, 2, 2.4), matLeather));
    canteenHolster.position.set(leftSideX - 0.026 * S, bodyBotY + 0.105 * S, bodyCenterZ + 0.008 * S);
    packSwayPivot.add(canteenHolster);

    const canteenGeo = makeLatheProfile([
        [0, 0], [L.rCanteen * 0.86, 0], [L.rCanteen, 0.014 * S], [L.rCanteen, L.canteenH * 0.72],
        [L.rCanteen * 0.44, L.canteenH * 0.88], [L.rCanteen * 0.46, L.canteenH], [0, L.canteenH]
    ], 14);
    const canteenMesh = markNamedPart(makeMesh('side_canteen_bottle', canteenGeo, matSteel));
    canteenMesh.position.set(leftSideX - 0.036 * S, bodyBotY + 0.065 * S, bodyCenterZ + 0.008 * S);
    canteenMesh.rotation.z = 0.05;
    packSwayPivot.add(canteenMesh);

    const corkGeo = makeLatheProfile([
        [0, 0], [L.rCanteen * 0.36, 0], [L.rCanteen * 0.42, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const canteenCork = makeMesh('side_canteen_cork', corkGeo, matCork);
    canteenCork.position.set(leftSideX - 0.044 * S, bodyBotY + 0.065 * S + L.canteenH - 0.004 * S, bodyCenterZ + 0.008 * S);
    canteenCork.rotation.z = 0.05;
    packSwayPivot.add(canteenCork);

    const rightSideX = L.packW * 0.5;
    const rightPouch = markNamedPart(makeMesh('side_utility_pouch', makeRoundedBox(0.072 * S, 0.155 * S, 0.118 * S, 0.018 * S, 2, 2.4), matCanvas));
    rightPouch.position.set(rightSideX + 0.022 * S, bodyBotY + 0.115 * S, bodyCenterZ + 0.005 * S);
    const rightPouchTrim = makeMesh('side_pouch_trim', makeRoundedBox(0.076 * S, 0.026 * S, 0.122 * S, 0.008 * S, 2, 2.4), matLeather);
    rightPouchTrim.position.set(rightSideX + 0.022 * S, bodyBotY + 0.165 * S, bodyCenterZ + 0.005 * S);
    packSwayPivot.add(rightPouch, rightPouchTrim);

    // Brass carabiner loop on upper right side
    const carabinerLoop = makeMesh('side_carabiner_loop', makeTaperedTube([
        [rightSideX - 0.008 * S, bodyCenterY + 0.06 * S, bodyCenterZ + 0.01 * S],
        [rightSideX + 0.032 * S, bodyCenterY + 0.045 * S, bodyCenterZ + 0.015 * S],
        [rightSideX + 0.028 * S, bodyCenterY + 0.015 * S, bodyCenterZ + 0.015 * S],
        [rightSideX - 0.008 * S, bodyCenterY + 0.03 * S, bodyCenterZ + 0.01 * S]
    ], 0.007 * S, 12, 6), matBrass);
    packSwayPivot.add(carabinerLoop);

    // ---- 5. Hinged Top Flap Lid (Zeroed Rest Pose + openAmount via makeOffsetGroup) ----
    const lidHingeY = bodyTopY + 0.006 * S;
    const lidHingeZ = bodyCenterZ - L.packD * 0.44;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));

    const lidOpenAngle = -openAmount * (88 * Math.PI / 180);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [lidOpenAngle, 0, 0] });

    const lidCap = markNamedPart(makeMesh('flap_lid_cap', makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.028 * S, 3, 2.5), matCanvas));
    lidCap.position.set(0, L.lidH * 0.44, L.lidD * 0.44);
    flapLidOffset.add(lidCap);

    const lidTopPocket = makeMesh('flap_lid_pocket', makeRoundedBox(L.lidW * 0.72, 0.032 * S, L.lidD * 0.62, 0.012 * S, 2, 2.4), matLeather);
    lidTopPocket.position.set(0, L.lidH * 0.82, L.lidD * 0.44);
    flapLidOffset.add(lidTopPocket);

    const grabHandle = makeMesh('flap_grab_handle', makeTaperedTube([
        [-0.068 * S, L.lidH * 0.72, 0.035 * S],
        [-0.052 * S, L.lidH * 1.24, 0.030 * S],
        [0.052 * S, L.lidH * 1.24, 0.030 * S],
        [0.068 * S, L.lidH * 0.72, 0.035 * S]
    ], 0.011 * S, 12, 8), matLeather);
    flapLidOffset.add(grabHandle);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const lidStrap = makeMesh(`lid_closure_strap_${tag}`, makeRoundedBox(0.028 * S, 0.058 * S, 0.016 * S, 0.004 * S, 2, 2.3), matLeather);
        lidStrap.position.set(sgn * L.packW * 0.25, L.lidH * 0.16, L.lidD * 0.90);
        const lidBuckle = makeMesh(`lid_closure_buckle_${tag}`, makeRoundedBox(0.036 * S, 0.030 * S, 0.020 * S, 0.005 * S, 2, 2.4), matBrass);
        lidBuckle.position.set(sgn * L.packW * 0.25, L.lidH * 0.06, L.lidD * 0.93);
        flapLidOffset.add(lidStrap, lidBuckle);
    }

    // ---- 6. Optional Expedition Gear Cluster: Under-Pack Bedroll, Trekking Pole & Swinging Camp Lantern ----
    if (hasBedrollAndLantern) {
        const bedrollY = bodyBotY - L.rBedroll * 0.88;
        const bedrollGeo = makeLatheProfile([
            [0, -L.bedrollLen * 0.5], [L.rBedroll * 0.88, -L.bedrollLen * 0.5],
            [L.rBedroll, -L.bedrollLen * 0.42], [L.rBedroll * 0.96, 0],
            [L.rBedroll, L.bedrollLen * 0.42], [L.rBedroll * 0.88, L.bedrollLen * 0.5],
            [0, L.bedrollLen * 0.5]
        ], 16);
        const bedrollMesh = markNamedPart(makeMesh('pack_sleeping_bedroll', bedrollGeo, matBedroll));
        bedrollMesh.rotation.z = Math.PI * 0.5;
        bedrollMesh.position.set(0, bedrollY, bodyCenterZ + 0.010 * S);
        packSwayPivot.add(bedrollMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cinchGeo = makeLatheProfile([
                [L.rBedroll * 0.96, -0.014 * S], [L.rBedroll + 0.012 * S, -0.014 * S],
                [L.rBedroll + 0.012 * S, 0.014 * S], [L.rBedroll * 0.96, 0.014 * S]
            ], 16);
            const cinchMesh = makeMesh(`bedroll_cinch_${tag}`, cinchGeo, matLeather);
            cinchMesh.rotation.z = Math.PI * 0.5;
            cinchMesh.position.set(sgn * L.bedrollLen * 0.30, bedrollY, bodyCenterZ + 0.010 * S);
            const cinchBuckle = makeMesh(`bedroll_buckle_${tag}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.4), matBrass);
            cinchBuckle.position.set(sgn * L.bedrollLen * 0.30, bedrollY + 0.012 * S, bodyCenterZ + 0.010 * S + L.rBedroll + 0.010 * S);
            packSwayPivot.add(cinchMesh, cinchBuckle);
        }

        // Strapped telescopic trekking pole on left side (-X, tilted subtly)
        const poleGroup = makeGroup('trekking_pole_assembly');
        poleGroup.position.set(leftSideX - 0.018 * S, bodyCenterY + 0.03 * S, bodyCenterZ - 0.048 * S);
        poleGroup.rotation.set(0.06, 0, 0.08 + (rand() - 0.5) * 0.04);
        const poleShaft = markNamedPart(makeMesh('trekking_pole_shaft', makeTaperedTube([[0, -0.24 * S, 0], [0, 0.25 * S, 0]], [L.rPole * 0.72, L.rPole], 8, 8), matSteel));
        const poleGrip = makeMesh('trekking_pole_grip', makeRoundedBox(0.030 * S, 0.11 * S, 0.030 * S, 0.010 * S, 2, 2.5), matCork);
        poleGrip.position.set(0, 0.24 * S, 0);
        const poleBasket = makeMesh('trekking_pole_basket', makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0, 0.010 * S]
        ], 10), matPad);
        poleBasket.position.set(0, -0.20 * S, 0);
        poleGroup.add(poleShaft, poleGrip, poleBasket);
        packSwayPivot.add(poleGroup);

        // Hanging Camp Lantern on articulated pendulum pivot (+X right carabiner)
        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', packSwayPivot, [rightSideX + 0.030 * S, bodyCenterY + 0.018 * S, bodyCenterZ + 0.015 * S], {
            role: 'lantern_pendulum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-8, 24] }
        }));
        const lanternBail = makeMesh('lantern_bail_hook', makeTaperedTube([[0, 0.008 * S, 0], [0, -0.024 * S, 0]], 0.005 * S, 6, 6), matBrass);
        const lanternCap = makeMesh('lantern_top_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.75, 0.022 * S], [0, 0.028 * S]
        ], 12), matBrass);
        lanternCap.position.set(0, -0.044 * S, 0);

        const lanternGlobe = makeMesh('lantern_glass_globe', makeLatheProfile([
            [0, 0], [L.rLantern * 0.76, 0], [L.rLantern * 0.92, 0.028 * S], [L.rLantern * 0.78, 0.056 * S], [0, 0.056 * S]
        ], 12), matGlass, false);
        lanternGlobe.position.set(0, -0.098 * S, 0);

        const lanternFlame = markNamedPart(makeMesh('lantern_core_flame', makeLatheProfile([
            [0, 0], [L.rLantern * 0.34, 0.010 * S], [L.rLantern * 0.24, 0.032 * S], [0, 0.044 * S]
        ], 10), matCore, false));
        lanternFlame.position.set(0, -0.092 * S, 0);

        const lanternBase = makeMesh('lantern_base_cup', makeLatheProfile([
            [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.02, 0.016 * S], [L.rLantern * 0.88, 0.024 * S], [0, 0.024 * S]
        ], 12), matBrass);
        lanternBase.position.set(0, -L.lanternH - 0.004 * S, 0);

        lanternPivot.add(lanternBail, lanternCap, lanternGlobe, lanternFlame, lanternBase);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, bodyTopY - 0.01 * S, bodyCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', flapLidOffset, [0, L.lidH + 0.008 * S, L.lidD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(backPlate, { name: 'col_back_frame', type: 'box', parentNode: animGroup, pad: 0.005 * S, layer: 'equipment' });
    addAutoCollider([packBody, baseBoot, frontPocket], { name: 'col_pack_body', type: 'box', parentNode: packSwayPivot, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider(lidCap, { name: 'col_pack_lid', type: 'box', parentNode: flapLidPivot, pad: 0.005 * S, layer: 'equipment' });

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