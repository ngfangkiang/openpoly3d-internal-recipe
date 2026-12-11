// Asset: chef_apron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan chef apron with torso-conformed bib, skinned pleated skirt,
// wrap-around waist bow & skinned ties, articulated pocket flap, brass hardware, and culinary tools.

export const meta = {
    id: 'chef_apron',
    name: 'Chef Apron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'pocket_tool_storage', 'swaying_hem'],
    sceneTags: ['apron', 'chef', 'kitchen', 'culinary', 'wearable', 'cloth'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_bistro', options: ['classic_bistro', 'artisan_denim', 'patisserie_rose'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        skirtLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        pocketTools: { type: 'boolean', group: 'structure', default: true },
        pocketOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bistro Chef', values: { colorway: 'classic_bistro', fitClearance: 1.0, skirtLength: 1.0, pocketTools: true, pocketOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Line Cook', values: { colorway: 'classic_bistro', fitClearance: 0.9, skirtLength: 0.75, pocketTools: false, pocketOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Artisan Denim', values: { colorway: 'artisan_denim', fitClearance: 1.15, skirtLength: 1.25, pocketTools: true, pocketOpen: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late-Night Patisserie', values: { colorway: 'patisserie_rose', fitClearance: 1.0, skirtLength: 1.05, pocketTools: true, pocketOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Barista', values: { colorway: 'artisan_denim', fitClearance: 1.05, skirtLength: 0.85, pocketTools: false, pocketOpen: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chef_toque_hat', 'artisan_rolling_pin', 'bistro_spice_rack', 'copper_saucepan_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeSubdividedSheet, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, bindAutoSkinByAxis, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_bistro', 'artisan_denim', 'patisserie_rose'], 'classic_bistro');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const skirtLength = clamp(options.skirtLength, 0.75, 1.25, 1.0);
    const pocketTools = options.pocketTools !== undefined ? Boolean(options.pocketTools) : true;
    const pocketOpen = clamp(options.pocketOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, skirtLength, pocketTools, pocketOpen, nightMode, scale: S });

    const PALETTES = {
        classic_bistro: {
            canvas: '#F5EFE2', trim: '#C93B4B', leather: '#5A3A22', wood: '#9C6B3F',
            brass: '#D4A24C', steel: '#B8C4D0', led: '#FF9E2C', towelBase: '#FFF6E5', towelStripe: '#C93B4B'
        },
        artisan_denim: {
            canvas: '#38557A', trim: '#E8DFCF', leather: '#8C5832', wood: '#A87644',
            brass: '#D4924C', steel: '#C2CDD8', led: '#00E5FF', towelBase: '#F2E9DA', towelStripe: '#2F6FD6'
        },
        patisserie_rose: {
            canvas: '#FFF6E5', trim: '#C94A6A', leather: '#6E4726', wood: '#B07B4A',
            brass: '#D8AA52', steel: '#BCC8D4', led: '#FF9E2C', towelBase: '#FFF6E5', towelStripe: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_bistro;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const torsoHalfW = Math.max(0.175, clr.torsoHalfW || 0.18) * fitClearance * S;
    const torsoHalfD = Math.max(0.115, (clr.torsoDepth || 0.22) * 0.52) * fitClearance * S;
    const frontZ = torsoHalfD + 0.015 * S;
    const backZ = -(torsoHalfD + 0.013 * S);
    const bibH = 0.29 * S;
    const bibW = torsoHalfW * 1.44;
    const bibTopHalfW = bibW * 0.39;
    const skirtH = 0.42 * skirtLength * S;
    const skirtW = torsoHalfW * 2.06;
    const neckLiftY = bibH + Math.max(0.12 * S, (clr.shoulderArchLiftY || 0.12) * S);
    const neckHalfW = Math.max(0.088 * S, Math.min(bibTopHalfW * 0.92, (clr.collarHalfW || 0.11) * 0.62 * S));

    const L = strictLayout({
        S, fitClearance, skirtLength,
        torsoHalfW, torsoHalfD, frontZ, backZ,
        bibH, bibW, bibTopHalfW, skirtH, skirtW,
        neckLiftY, neckHalfW,
        pocketW: bibW * 0.78,
        pocketH: 0.155 * S,
        pocketD: 0.032 * S,
        pocketY: -0.125 * S,
        rGrommet: 0.012 * S,
        rRivet: 0.0055 * S,
        rRing: 0.022 * S
    });

    const matCanvas = makeMat('mat_apron_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_apron_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTowel = makeMat('mat_towel_base', 'cloth_accent', {
        color: pal.towelBase, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTowelStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
        color: pal.towelStripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matWood = makeMat('mat_wood_spoon', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkRecess = makeMat('mat_pocket_interior', 'secondary_trim', {
        color: '#2B231E', roughness: 0.92, metalness: 0.02
    });
    const matTimerLed = makeMat('mat_timer_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chef_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([w * 0.024, w * 0.018]);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.09, cy - h * 0.09, w * 0.095, 0, Math.PI * 2);
        ctx.arc(cx, cy - h * 0.14, w * 0.105, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.09, cy - h * 0.09, w * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - w * 0.13, cy - h * 0.04, w * 0.26, h * 0.11);

        ctx.fillStyle = pal.brass;
        ctx.fillRect(cx - w * 0.14, cy + h * 0.06, w * 0.28, h * 0.032);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(w * 0.115)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF', cx, cy + h * 0.20, w * 0.56);
    }, { size: 512, roughness: 0.72, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_bistro;
        if (matByName.mat_apron_canvas) matByName.mat_apron_canvas.color.set(p.canvas);
        if (matByName.mat_apron_trim) matByName.mat_apron_trim.color.set(p.trim);
        if (matByName.mat_towel_base) matByName.mat_towel_base.color.set(p.towelBase);
        if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.towelStripe);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_wood_spoon) matByName.mat_wood_spoon.color.set(p.wood);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_steel_tool) matByName.mat_steel_tool.color.set(p.steel);
        if (matByName.mat_timer_led) {
            matByName.mat_timer_led.color.set(p.led);
            setDayEmissive(matByName.mat_timer_led, p.led, 0.18);
            setNightEmissive(matByName.mat_timer_led, p.led, 1.35);
        }
    });

    // 1. Primary Massing: Upper Chest Bib
    const bibGeo = makeSubdividedSheet(L.bibW, L.bibH, 0.014 * S, {
        segX: 14, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.0,
        wrapCurvX: 1.25 / S, curveZ: 0.010 * S, centered: false
    });
    const apronBib = markNamedPart(makeMesh('apron_bib', bibGeo, matCanvas));
    apronBib.position.set(0, L.bibH, L.frontZ);
    animGroup.add(apronBib);

    const bibTopTrim = markNamedPart(makeMesh('bib_top_trim', makeRoundedBox(L.bibTopHalfW * 2.02, 0.022 * S, 0.020 * S, 0.006 * S, 2, 2.4), matTrim));
    bibTopTrim.position.set(0, L.bibH - 0.006 * S, L.frontZ - 0.004 * S);
    animGroup.add(bibTopTrim);

    mountSurfaceDecal('chef_crest_decal', apronBib, matCrestDecal, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.018 * S], parent: animGroup
    });

    // 2. Primary Massing: Skinned Pleated Lower Skirt
    const skirtPivot = markNamedPart(makeBonePivot('apron_skirt_pivot', animGroup, [0, 0.008 * S, L.frontZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-12, 36], z: [-16, 16] }
    }));
    const skirtGeo = makeSubdividedSheet(L.skirtW, L.skirtH, 0.015 * S, {
        segX: 16, segY: 12, topWidthRatio: 0.92, bottomWidthRatio: 1.14,
        wrapCurvX: 1.75 / S, curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('apron_skirt', skirtGeo, matCanvas, {
        boneCount: 3, bonePrefix: 'apron', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot
    });
    for (const b of skirtRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-10, 28], z: [-14, 14] }
        });
    }

    // Bottom contrast hem band mounted onto skirt tip bone so it follows skirt motion
    const hemBandGeo = makeSubdividedSheet(L.skirtW * 1.11, 0.036 * S, 0.019 * S, {
        segX: 14, segY: 2, topWidthRatio: 0.98, bottomWidthRatio: 1.01,
        wrapCurvX: 1.55 / S, curveZ: 0.004 * S, centered: false
    });
    const skirtHemBand = markNamedPart(makeMesh('apron_hem_band', hemBandGeo, matTrim));
    skirtHemBand.position.set(0, 0.034 * S, 0.002 * S);
    skirtRig.tipBone.add(skirtHemBand);

    // 3. Primary Massing: 360-degree Wrap-Around Waistband
    const waistPts = [];
    const waistSteps = 20;
    for (let i = 0; i < waistSteps; i++) {
        const ang = (i / waistSteps) * Math.PI * 2;
        const wx = Math.sin(ang) * (L.torsoHalfW + 0.016 * S);
        const wz = Math.cos(ang) * (L.torsoHalfD + 0.016 * S);
        waistPts.push([wx, 0, wz]);
    }
    const waistbandMesh = markNamedPart(makeMesh('waistband_strap', makeTaperedTube(waistPts, 0.016 * S, {
        profile: 'strap', aspect: 2.35, closed: true, tubularSeg: 28, radialSeg: 8, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(waistbandMesh);

    const waistFrontPatch = makeMesh('waist_front_band', makeRoundedBox(L.bibW * 1.04, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.5), matLeather);
    waistFrontPatch.position.set(0, 0, L.frontZ + 0.006 * S);
    animGroup.add(waistFrontPatch);

    // 4. Primary Massing: Conformed Leather Neck Strap Loop + Shoulder Buckle
    const neckPts = [
        [-L.bibTopHalfW + 0.016 * S, L.bibH - 0.006 * S, L.frontZ - 0.006 * S],
        [-L.neckHalfW * 1.12, L.bibH + 0.065 * S, L.frontZ * 0.62],
        [-L.neckHalfW * 1.04, L.neckLiftY, L.frontZ * 0.02],
        [-L.neckHalfW * 0.82, L.neckLiftY - 0.012 * S, L.backZ * 0.58],
        [0, L.neckLiftY - 0.024 * S, L.backZ * 0.72],
        [L.neckHalfW * 0.82, L.neckLiftY - 0.012 * S, L.backZ * 0.58],
        [L.neckHalfW * 1.04, L.neckLiftY, L.frontZ * 0.02],
        [L.neckHalfW * 1.12, L.bibH + 0.065 * S, L.frontZ * 0.62],
        [L.bibTopHalfW - 0.016 * S, L.bibH - 0.006 * S, L.frontZ - 0.006 * S]
    ];
    const neckStrap = markNamedPart(makeMesh('neck_strap_loop', makeTaperedTube(neckPts, 0.0125 * S, {
        profile: 'strap', aspect: 2.1, tubularSeg: 28, radialSeg: 8, normalHint: [0, 1, 0]
    }), matLeather));
    animGroup.add(neckStrap);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const bx = sgn * (L.bibTopHalfW - 0.016 * S);
        const tab = makeMesh(`bib_strap_tab_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.4), matLeather);
        tab.position.set(bx, L.bibH - 0.014 * S, L.frontZ + 0.002 * S);
        const grommet = makeMesh(`bib_grommet_${tag}`, new THREE.TorusGeometry(L.rGrommet, 0.0042 * S, 8, 16), matBrass);
        grommet.position.set(bx, L.bibH - 0.010 * S, L.frontZ + 0.011 * S);
        const rivet = makeMesh(`bib_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matBrass);
        rivet.position.set(bx, L.bibH - 0.026 * S, L.frontZ + 0.012 * S);
        animGroup.add(tab, grommet, rivet);
    }

    // Asymmetric Brass Slider Buckle on Left Shoulder Strap
    const neckBuckle = markNamedPart(makeMesh('neck_slider_buckle', makeRoundedBox(0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass));
    neckBuckle.position.set(L.neckHalfW * 1.12, L.bibH + 0.068 * S, L.frontZ * 0.62);
    neckBuckle.rotation.set(0.55, 0.25, -0.18);
    animGroup.add(neckBuckle);

    // 5. Secondary Massing: Front Utility Pocket + Articulated Flap
    const pocketHost = makeGroup('front_pocket_group');
    pocketHost.position.set(0, L.pocketY, L.frontZ + 0.016 * S);
    animGroup.add(pocketHost);

    const pocketBody = markNamedPart(makeMesh('front_pocket_body', makeRecessedPanel(
        L.pocketW, L.pocketH, L.pocketD, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }
    ), matCanvas));
    pocketHost.add(pocketBody);

    const pocketLiner = makeMesh('front_pocket_liner', makeRoundedBox(L.pocketW * 0.86, 0.018 * S, L.pocketD * 0.52, 0.004 * S, 2, 2.2), matDarkRecess);
    pocketLiner.position.set(0, L.pocketH * 0.44, 0);
    const pocketDivider = makeMesh('front_pocket_stitch_divider', makeRoundedBox(0.012 * S, L.pocketH * 0.86, 0.008 * S, 0.003 * S, 2, 2.2), matLeather);
    pocketDivider.position.set(0, -0.004 * S, L.pocketD * 0.5 + 0.002 * S);
    pocketHost.add(pocketLiner, pocketDivider);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const pRiv = makeMesh(`pocket_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet * 1.1, 8, 6), matBrass);
        pRiv.position.set(sgn * (L.pocketW * 0.44), L.pocketH * 0.40, L.pocketD * 0.5 + 0.003 * S);
        pocketHost.add(pRiv);
    }

    const flapPivot = markNamedPart(mountPivotAtLocal('pocket_flap_pivot', pocketHost, [0, L.pocketH * 0.48, L.pocketD * 0.36], {
        role: 'pocket_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }, defaultOpenRatio: pocketOpen
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'pocket_flap_offset', { rot: [-pocketOpen * 1.05, 0, 0] });
    const flapMesh = markNamedPart(makeMesh('pocket_flap_lid', makeRoundedBox(L.pocketW * 0.96, 0.056 * S, 0.014 * S, 0.006 * S, 2, 2.5), matLeather));
    flapMesh.position.set(0, -0.024 * S, 0.008 * S);
    const flapSnap = makeMesh('pocket_flap_snap', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 12), matBrass);
    flapSnap.rotation.x = Math.PI * 0.5;
    flapSnap.position.set(0, -0.038 * S, 0.016 * S);
    flapOffset.add(flapMesh, flapSnap);

    // 6. Asymmetric Clip-On Brass Kitchen Timer (Localized Night Accent)
    const timerGroup = markNamedPart(makeGroup('kitchen_timer_clip'));
    timerGroup.position.set(-L.bibW * 0.34, 0.024 * S, L.frontZ + 0.020 * S);
    timerGroup.rotation.z = 0.06;
    animGroup.add(timerGroup);

    const timerBody = makeMesh('timer_housing', makeRoundedBox(0.058 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.5), matBrass);
    const timerScreen = makeMesh('timer_display_face', makeRoundedBox(0.042 * S, 0.024 * S, 0.006 * S, 0.003 * S, 2, 2.2), matDarkRecess);
    timerScreen.position.set(0, 0.002 * S, 0.009 * S);
    const timerLed = makeMesh('timer_led_bar', makeRoundedBox(0.028 * S, 0.009 * S, 0.005 * S, 0.002 * S, 2, 2.2), matTimerLed, false);
    timerLed.position.set(0, 0.002 * S, 0.012 * S);
    const timerKnob = makeMesh('timer_dial_knob', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 10), matSteel);
    timerKnob.position.set(0.018 * S, 0.024 * S, 0);
    timerGroup.add(timerBody, timerScreen, timerLed, timerKnob);

    // 7. Back-3/4 Hero Feature: Sculpted Waist Tie Bow & Twin Skinned Hanging Tie Ribbons
    const bowKnot = markNamedPart(makeMesh('waist_bow_knot', makeRoundedBox(0.056 * S, 0.046 * S, 0.040 * S, 0.014 * S, 2, 2.5), matTrim));
    bowKnot.position.set(0, 0, L.backZ - 0.014 * S);
    animGroup.add(bowKnot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const loopPts = [
            [0, 0, L.backZ - 0.014 * S],
            [sgn * 0.055 * S, 0.036 * S, L.backZ - 0.034 * S],
            [sgn * 0.115 * S, 0.014 * S, L.backZ - 0.042 * S],
            [sgn * 0.098 * S, -0.028 * S, L.backZ - 0.036 * S],
            [sgn * 0.038 * S, -0.016 * S, L.backZ - 0.020 * S],
            [0, 0, L.backZ - 0.014 * S]
        ];
        const bowLoop = makeMesh(`waist_bow_loop_${tag}`, makeTaperedTube(loopPts, 0.011 * S, {
            profile: 'ribbon', aspect: 2.3, closed: true, tubularSeg: 18, radialSeg: 8, normalHint: [0, 0, -1]
        }), matTrim);
        animGroup.add(bowLoop);

        const tiePivot = markNamedPart(makeBonePivot(`tie_${tag}_pivot`, animGroup, [sgn * 0.018 * S, -0.014 * S, L.backZ - 0.022 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-15, 40], z: [-22, 22] }
        }));
        const jitterX = (rand() - 0.5) * 0.014 * S;
        const tailLen = (0.24 + idx * 0.03) * S;
        const tailPts = [
            [0, 0, 0],
            [sgn * 0.036 * S + jitterX, -tailLen * 0.38, -0.020 * S],
            [sgn * 0.054 * S + jitterX, -tailLen * 0.74, -0.012 * S],
            [sgn * 0.062 * S, -tailLen, -0.018 * S]
        ];
        const tieRig = makeSkinnedTube(`waist_tie_tail_${tag}`, tailPts, [0.012 * S, 0.013 * S, 0.015 * S, 0.016 * S], matTrim, {
            boneCount: 2, bonePrefix: `tie_${tag}`, parent: tiePivot, pinRoot: true,
            profile: 'ribbon', aspect: 2.5, tubularSeg: 14, radialSeg: 6, normalHint: [0, 0, -1]
        });
        for (const tb of tieRig.bones) {
            registerJoint(tb, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-12, 32], z: [-18, 18] }
            });
        }
    }

    // 8. Tertiary Structure Toggle: Side Brass D-Ring + Hanging Towel + Tucked Culinary Tools
    if (pocketTools) {
        // Side Brass D-Ring & Folded Kitchen Towel on Left Hip (+X)
        const ringTab = makeMesh('towel_loop_tab', makeRoundedBox(0.020 * S, 0.044 * S, 0.028 * S, 0.005 * S, 2, 2.4), matLeather);
        ringTab.position.set(L.torsoHalfW + 0.020 * S, -0.014 * S, 0.024 * S);
        animGroup.add(ringTab);

        const towelPivot = markNamedPart(mountPivotAtLocal('towel_ring_pivot', animGroup, [L.torsoHalfW + 0.024 * S, -0.034 * S, 0.024 * S], {
            role: 'towel_hang', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-14, 34] }
        }));
        const towelOffset = makeOffsetGroup(towelPivot, 'towel_ring_offset', { rot: [0, 0, 0.08 + pocketOpen * 0.14] });
        const dRing = markNamedPart(makeMesh('towel_brass_ring', new THREE.TorusGeometry(L.rRing, 0.0048 * S, 8, 18), matBrass));
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(0, -0.014 * S, 0);
        towelOffset.add(dRing);

        const towelBody = markNamedPart(makeMesh('hanging_kitchen_towel', makeRoundedBox(0.022 * S, 0.22 * S, 0.088 * S, 0.009 * S, 2, 2.5, { taper: 1.12, taperAnchor: 'top' }), matTowel));
        towelBody.position.set(0.010 * S, -0.135 * S, 0);
        const towelStripeA = makeMesh('towel_stripe_top', makeRoundedBox(0.025 * S, 0.018 * S, 0.090 * S, 0.004 * S, 2, 2.2), matTowelStripe);
        towelStripeA.position.set(0.010 * S, -0.195 * S, 0);
        const towelStripeB = makeMesh('towel_stripe_bot', makeRoundedBox(0.025 * S, 0.012 * S, 0.090 * S, 0.003 * S, 2, 2.2), matTowelStripe);
        towelStripeB.position.set(0.010 * S, -0.222 * S, 0);
        towelOffset.add(towelBody, towelStripeA, towelStripeB);

        // Wooden Tasting Spoon tucked in left pocket compartment
        const spoonGroup = markNamedPart(makeGroup('tucked_wooden_spoon'));
        spoonGroup.position.set(L.pocketW * 0.22, L.pocketH * 0.36, 0.002 * S);
        spoonGroup.rotation.set(0.10, 0, -0.22);
        pocketHost.add(spoonGroup);

        const spoonHandle = makeMesh('spoon_handle', makeLatheProfile([
            [0, -0.075 * S], [0.007 * S, -0.070 * S], [0.006 * S, 0.02 * S], [0.0085 * S, 0.075 * S], [0, 0.082 * S]
        ], 10), matWood);
        const spoonBowl = makeMesh('spoon_bowl', makeSmoothBlob(0.024 * S, {
            wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.42
        }), matWood);
        spoonBowl.position.set(0, 0.104 * S, 0.003 * S);
        spoonGroup.add(spoonHandle, spoonBowl);

        // Stainless Balloon Whisk tucked in right pocket compartment
        const whiskGroup = markNamedPart(makeGroup('tucked_wire_whisk'));
        whiskGroup.position.set(-L.pocketW * 0.24, L.pocketH * 0.36, 0.002 * S);
        whiskGroup.rotation.set(0.08, 0, 0.20);
        pocketHost.add(whiskGroup);

        const whiskHandle = makeMesh('whisk_handle', makeLatheProfile([
            [0, -0.078 * S], [0.010 * S, -0.072 * S], [0.011 * S, 0.015 * S], [0.009 * S, 0.032 * S], [0, 0.035 * S]
        ], 10), matSteel);
        const whiskCollar = makeMesh('whisk_collar', new THREE.CylinderGeometry(0.0115 * S, 0.0105 * S, 0.016 * S, 10), matBrass);
        whiskCollar.position.set(0, 0.028 * S, 0);
        whiskGroup.add(whiskHandle, whiskCollar);

        for (let wIdx = 0; wIdx < 3; wIdx++) {
            const ang = (wIdx / 3) * Math.PI;
            const cA = Math.cos(ang);
            const sA = Math.sin(ang);
            const rLoop = 0.024 * S;
            const wirePts = [
                [0, 0.032 * S, 0],
                [cA * rLoop * 0.85, 0.072 * S, sA * rLoop * 0.85],
                [cA * rLoop, 0.108 * S, sA * rLoop],
                [0, 0.128 * S, 0],
                [-cA * rLoop, 0.108 * S, -sA * rLoop],
                [-cA * rLoop * 0.85, 0.072 * S, -sA * rLoop * 0.85],
                [0, 0.032 * S, 0]
            ];
            const wire = makeMesh(`whisk_wire_${wIdx + 1}`, makeTaperedTube(wirePts, 0.0028 * S, 16, 6), matSteel);
            whiskGroup.add(wire);
        }

        // Chef's Pocket Thermometer clipped near chest bib
        const thermoGroup = makeGroup('chest_thermometer');
        thermoGroup.position.set(L.bibW * 0.30, L.bibH * 0.36, L.frontZ + 0.015 * S);
        thermoGroup.rotation.z = -0.14;
        animGroup.add(thermoGroup);

        const thermoSheath = makeMesh('thermo_sheath', makeLatheProfile([
            [0, -0.055 * S], [0.0075 * S, -0.050 * S], [0.0075 * S, 0.042 * S], [0, 0.046 * S]
        ], 10), matSteel);
        const thermoCap = makeMesh('thermo_cap', new THREE.CylinderGeometry(0.010 * S, 0.0085 * S, 0.014 * S, 10), matTrim);
        thermoCap.position.set(0, 0.046 * S, 0);
        const thermoClip = makeMesh('thermo_clip', makeRoundedBox(0.005 * S, 0.036 * S, 0.006 * S, 0.002 * S, 2, 2.2), matBrass);
        thermoClip.position.set(0, 0.024 * S, 0.009 * S);
        thermoGroup.add(thermoSheath, thermoCap, thermoClip);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('pocket_tool_slot', pocketHost, [0.04 * S, L.pocketH * 0.38, 0.004 * S], [0, 0, -0.18], { accepts: ['tool', 'prop_small'] });

    addCollider({
        name: 'col_apron_bib', type: 'box', parentNode: animGroup,
        center: [0, L.bibH * 0.56, L.frontZ * 0.35],
        halfExtents: [L.bibW * 0.52, L.bibH * 0.65, L.torsoHalfD * 0.85], layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_skirt', type: 'box', parentNode: skirtPivot,
        center: [0, -L.skirtH * 0.5, -0.01 * S],
        halfExtents: [L.skirtW * 0.52, L.skirtH * 0.52, 0.055 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_waist', type: 'box', parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.torsoHalfW + 0.04 * S, 0.045 * S, L.torsoHalfD + 0.045 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}