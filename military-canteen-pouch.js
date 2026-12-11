// Asset: military_canteen_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'military_canteen_pouch',
    name: 'Military Canteen Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'hydration_gear'],
    sceneTags: ['military', 'canteen', 'pouch', 'tactical', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pouchWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field Issue', values: { colorway: 'olive_drab', strapMode: 'tucked', pouchWidth: 1.0, openAmount: 0.0, hasSideKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Recon', values: { colorway: 'olive_drab', strapMode: 'tucked', pouchWidth: 0.85, openAmount: 0.0, hasSideKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Rig Worn', values: { colorway: 'desert_tan', strapMode: 'worn', pouchWidth: 1.2, openAmount: 0.2, hasSideKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'night_ops', strapMode: 'tucked', pouchWidth: 1.05, openAmount: 0.8, hasSideKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Patrol Harness', values: { colorway: 'desert_tan', strapMode: 'worn', pouchWidth: 0.95, openAmount: 0.4, hasSideKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_pouch', 'field_radio_pack', 'combat_utility_belt', 'military_helmet_nvg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCanvasDecal,
        mountPivotAtLocal, makeOffsetGroup, mountSurfaceDecal, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'night_ops'], 'olive_drab');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchWidth = clamp(options.pouchWidth, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideKit = options.hasSideKit !== undefined ? Boolean(options.hasSideKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchWidth, openAmount, hasSideKit, nightMode, scale: S });

    const PALETTES = {
        olive_drab: { canvas: '#4E5D42', webbing: '#333D2B', leather: '#5A3A22', metal: '#8F9BA6', brass: '#D4A24C', glow: '#39FF88', stencil: '#E6DEC3' },
        desert_tan: { canvas: '#B89F74', webbing: '#826C48', leather: '#6E4B2E', metal: '#B8C4D0', brass: '#C99842', glow: '#FF9E2C', stencil: '#3E3324' },
        night_ops: { canvas: '#2F3640', webbing: '#1D2229', leather: '#3A414A', metal: '#646E7A', brass: '#9AA6B4', glow: '#00E5FF', stencil: '#B8C4D0' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier: roleProfile.recommendedPauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        pouchW: 0.22 * S * pouchWidth,
        pouchH: 0.26 * S,
        pouchD: 0.145 * S,
        backPlateW: 0.20 * S * pouchWidth,
        backPlateH: 0.235 * S,
        backPlateD: 0.022 * S,
        backPlateZ: 0.019 * S,
        swayPivotY: 0.098 * S,
        swayPivotZ: 0.026 * S,
        strapAnchorX: 0.072 * S * pouchWidth,
        rCanteen: 0.074 * S * Math.min(1.08, pouchWidth),
        rCap: 0.024 * S,
        rSnap: 0.011 * S,
        rGrommet: 0.012 * S,
        rCompass: 0.026 * S,
        flapHingeY: 0.020 * S,
        flapHingeZ: 0.012 * S,
        flapOpenRad: -openAmount * (100 * Math.PI / 180)
    });

    const matCanvas = makeMat('mat_canvas_main', 'primary_surface', {
        color: pal.canvas, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing_trim', 'secondary_trim', {
        color: pal.webbing, roughness: 0.74, metalness: 0.04, microKind: 'cloth', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matCanteen = makeMat('mat_canteen_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCap = makeMat('mat_canteen_cap', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_chemlight_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1 QT', w * 0.5, h * 0.38, w - 88);
        ctx.font = 'bold 54px monospace';
        ctx.fillText('SPEC-84 · OPS', w * 0.5, h * 0.72, w - 88);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.25, transparent: true });

    const matCompassDecal = makeCanvasDecal('mat_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#181C22';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#D8E2EC';
        ctx.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
            ctx.stroke();
        }
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.68);
        ctx.lineTo(cx + rad * 0.14, cy);
        ctx.lineTo(cx - rad * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx + rad * 0.12, cy);
        ctx.lineTo(cx - rad * 0.12, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rad * 0.74, 48);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.12,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        if (matByName.mat_canvas_main) matByName.mat_canvas_main.color.set(p.canvas);
        if (matByName.mat_webbing_trim) matByName.mat_webbing_trim.color.set(p.webbing);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_canteen_metal) matByName.mat_canteen_metal.color.set(p.metal);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_chemlight_glow) {
            matByName.mat_chemlight_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chemlight_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_chemlight_glow, p.glow, 1.55);
        }
        if (matByName.mat_compass_decal) {
            setDayEmissive(matByName.mat_compass_decal, p.glow, 0.12);
            setNightEmissive(matByName.mat_compass_decal, p.glow, 1.1);
        }
    });

    // A. Back-Mount MOLLE / ALICE Carrier (flush at z = 0 facing -Z on animGroup)
    const backPlate = markNamedPart(makeMesh('molle_backplate', makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.008 * S, 2, 2.35), matWebbing));
    backPlate.position.set(0, 0, L.backPlateZ);
    animGroup.add(backPlate);

    for (const [idx, yFrac] of [-0.30, 0.0, 0.30].entries()) {
        const palsBar = makeMesh(`molle_pals_bar_${idx + 1}`, makeRoundedBox(L.backPlateW * 0.88, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2), matCanvas);
        palsBar.position.set(0, L.backPlateH * yFrac, 0.005 * S);
        animGroup.add(palsBar);
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const xOff = sgn * L.strapAnchorX;
        const vStrap = makeMesh(`molle_strap_${tag}`, makeRoundedBox(0.026 * S, L.backPlateH * 0.92, 0.012 * S, 0.003 * S, 2, 2.2), matLeather);
        vStrap.position.set(xOff, 0, 0.008 * S);
        const aliceClip = markNamedPart(makeMesh(`alice_clip_${tag}`, makeRoundedBox(0.022 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.3), matCanteen));
        aliceClip.position.set(xOff, L.backPlateH * 0.24, 0.007 * S);
        const dRing = makeMesh(`top_d_ring_${tag}`, new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14), matBrass);
        dRing.position.set(xOff, L.backPlateH * 0.46, L.backPlateZ);
        animGroup.add(vStrap, aliceClip, dRing);

        if (strapMode === 'worn') {
            const startAnchor = [xOff, L.backPlateH * 0.40, 0.014 * S];
            const endAnchor = [xOff, -L.backPlateH * 0.38, 0.014 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.010 * S,
                inBackMountSpace: true, zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${tag}`, strapGeo, matLeather)));
            const adjuster = makeMesh(`harness_buckle_${tag}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.3), matBrass);
            adjuster.position.set(xOff, L.backPlateH * 0.36, 0.006 * S);
            animGroup.add(adjuster);
        }
    }

    // B. Main Canteen Pouch Body under pack_sway_pivot (strict -4° X cap prevents torso clip)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const pouchCenterY = -L.pouchH * 0.48;
    const pouchCenterZ = L.pouchD * 0.5;

    const pouchBody = markNamedPart(makeMesh('pouch_shell_outer', makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.026 * S, 3, 2.35, 0.95), matCanvas));
    pouchBody.position.set(0, pouchCenterY, pouchCenterZ);
    packSwayPivot.add(pouchBody);

    const pouchCavityTop = makeMesh('pouch_cavity_top', makeRecessedPanel(L.pouchW * 0.84, 0.034 * S, L.pouchD * 0.78, 0.014 * S, 0.026 * S, 0.004 * S, { upAxis: '+y' }), matWebbing);
    pouchCavityTop.position.set(0, L.pouchH * 0.012, pouchCenterZ);
    packSwayPivot.add(pouchCavityTop);

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.cos(a) * L.pouchW * 0.44, L.pouchH * 0.022, pouchCenterZ + Math.sin(a) * L.pouchD * 0.41]);
    }
    const collarRim = makeMesh('pouch_collar_rim', makeTaperedTube(collarPts, 0.009 * S, 24, 8, { closed: true }), matWebbing);
    packSwayPivot.add(collarRim);

    const bottomGusset = markNamedPart(makeMesh('pouch_bottom_gusset', makeRoundedBox(L.pouchW * 0.94, 0.034 * S, L.pouchD * 0.92, 0.012 * S, 2, 2.3), matLeather));
    bottomGusset.position.set(0, -L.pouchH * 0.94, pouchCenterZ);
    const drainGrommet = makeMesh('drain_grommet_bot', new THREE.TorusGeometry(L.rGrommet, 0.0038 * S, 8, 14), matBrass);
    drainGrommet.rotation.x = Math.PI * 0.5;
    drainGrommet.position.set(0, -L.pouchH * 0.995, pouchCenterZ);
    packSwayPivot.add(bottomGusset, drainGrommet);

    const cinchBand = makeMesh('pouch_front_cinch_band', makeRoundedBox(L.pouchW + 0.014 * S, 0.030 * S, L.pouchD + 0.012 * S, 0.009 * S, 2, 2.2), matWebbing);
    cinchBand.position.set(0, -L.pouchH * 0.58, pouchCenterZ);
    const buckleReceiver = markNamedPart(makeMesh('buckle_receiver_front', makeRoundedBox(0.048 * S, 0.040 * S, 0.020 * S, 0.006 * S, 2, 2.3), matLeather));
    buckleReceiver.position.set(0, -L.pouchH * 0.58, L.pouchD + 0.008 * S);
    const buckleKeepPin = makeMesh('buckle_keep_pin', makeRoundedBox(0.036 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.2), matBrass);
    buckleKeepPin.position.set(0, -L.pouchH * 0.58, L.pouchD + 0.011 * S);
    packSwayPivot.add(cinchBand, buckleReceiver, buckleKeepPin);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const snapStud = makeMesh(`pouch_snap_stud_${tag}`, new THREE.CylinderGeometry(L.rSnap, L.rSnap * 1.15, 0.010 * S, 10), matBrass);
        snapStud.rotation.x = Math.PI * 0.5;
        snapStud.position.set(sgn * L.pouchW * 0.30, -L.pouchH * 0.24, L.pouchD + 0.003 * S);
        packSwayPivot.add(snapStud);
    }

    // Nested Military Canteen & Cup peeking out from the open cavity
    const canteenProfile = [
        [0, -0.095 * S], [L.rCanteen * 0.78, -0.095 * S], [L.rCanteen * 0.92, -0.065 * S],
        [L.rCanteen * 0.96, 0.020 * S], [L.rCanteen * 0.72, 0.056 * S],
        [L.rCap * 0.88, 0.068 * S], [L.rCap * 0.88, 0.088 * S], [0, 0.088 * S]
    ];
    const canteenBody = markNamedPart(makeMesh('canteen_body', makeLatheProfile(canteenProfile, 18, [1.08, 1.0, 0.74]), matCanteen));
    canteenBody.position.set(0, -0.044 * S, pouchCenterZ);
    const cupLip = makeMesh('canteen_cup_lip', new THREE.TorusGeometry(L.rCanteen * 0.84, 0.005 * S, 8, 18), matCanteen);
    cupLip.rotation.x = Math.PI * 0.5;
    cupLip.scale.set(1.06, 0.74, 1.0);
    cupLip.position.set(0, 0.008 * S, pouchCenterZ);
    const capProfile = [
        [0, 0], [L.rCap * 1.08, 0], [L.rCap * 1.12, 0.008 * S],
        [L.rCap * 1.06, 0.024 * S], [L.rCap * 0.88, 0.028 * S], [0, 0.028 * S]
    ];
    const canteenCap = markNamedPart(makeMesh('canteen_screw_cap', makeLatheProfile(capProfile, 14), matCap));
    canteenCap.position.set(0, 0.028 * S, pouchCenterZ);
    const capTether = makeMesh('canteen_cap_tether', makeTaperedTube([
        [L.rCap * 0.85, 0.036 * S, pouchCenterZ],
        [L.rCap * 1.35, 0.028 * S, pouchCenterZ + 0.008 * S],
        [L.rCap * 1.05, 0.014 * S, pouchCenterZ]
    ], 0.004 * S, 10, 6), matBrass);
    packSwayPivot.add(canteenBody, cupLip, canteenCap, capTether);

    // C. Articulated Top Flap Lid (Zeroed Rest Pose on flap_lid_pivot, openAmount sunk in flap_lid_offset)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [L.flapOpenRad, 0, 0] });

    const flapHingeRiser = makeMesh('flap_hinge_riser', makeRoundedBox(L.pouchW * 0.90, 0.062 * S, 0.022 * S, 0.007 * S, 2, 2.2), matCanvas);
    flapHingeRiser.position.set(0, 0.026 * S, 0.002 * S);
    const flapCrown = markNamedPart(makeMesh('flap_lid_top', makeRoundedBox(L.pouchW * 1.03, 0.026 * S, L.pouchD + 0.018 * S, 0.011 * S, 2, 2.35), matCanvas));
    flapCrown.position.set(0, 0.052 * S, (L.pouchD + 0.004 * S) * 0.5);
    const flapTongue = markNamedPart(makeMesh('flap_lid_front_tongue', makeRoundedBox(L.pouchW * 0.96, 0.146 * S, 0.020 * S, 0.009 * S, 2, 2.3, 1.06), matCanvas));
    flapTongue.position.set(0, -0.022 * S, L.pouchD + 0.002 * S);
    const flapTrimBand = makeMesh('flap_edge_piping', makeRoundedBox(L.pouchW * 1.00, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.2), matWebbing);
    flapTrimBand.position.set(0, -0.088 * S, L.pouchD + 0.003 * S);
    const flapBuckleProng = makeMesh('flap_buckle_prong', makeRoundedBox(0.036 * S, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBrass);
    flapBuckleProng.position.set(0, -0.106 * S, L.pouchD + 0.005 * S);
    const flapPullTab = makeMesh('flap_pull_tab', makeRoundedBox(0.024 * S, 0.042 * S, 0.010 * S, 0.003 * S, 2, 2.2), matLeather);
    flapPullTab.position.set(0, -0.132 * S, L.pouchD + 0.006 * S);
    flapLidOffset.add(flapHingeRiser, flapCrown, flapTongue, flapTrimBand, flapBuckleProng, flapPullTab);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const snapCap = makeMesh(`flap_snap_cap_${tag}`, new THREE.CylinderGeometry(L.rSnap * 1.15, L.rSnap * 1.15, 0.009 * S, 12), matBrass);
        snapCap.rotation.x = Math.PI * 0.5;
        snapCap.position.set(sgn * L.pouchW * 0.30, -0.072 * S, L.pouchD + 0.013 * S);
        flapLidOffset.add(snapCap);
    }

    mountSurfaceDecal('decal_unit_stencil', flapTongue, matStencilDecal, [L.pouchW * 0.64, 0.074 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.014 * S], conformToSurface: 'auto', parent: flapLidOffset
    });

    // D. Asymmetric Tactical Side Kit (Purification Pocket + Compass on -X; Carabiner + Chem-Light on +X)
    if (hasSideKit) {
        const rightX = -L.pouchW * 0.5 - 0.018 * S;
        const sidePocket = markNamedPart(makeMesh('side_tablet_pocket', makeRoundedBox(0.048 * S, 0.115 * S, 0.076 * S, 0.012 * S, 2, 2.3), matCanvas));
        sidePocket.position.set(rightX, -L.pouchH * 0.56, pouchCenterZ + 0.006 * S);
        const sidePocketFlap = makeMesh('side_pocket_flap', makeRoundedBox(0.052 * S, 0.044 * S, 0.080 * S, 0.010 * S, 2, 2.3), matWebbing);
        sidePocketFlap.position.set(rightX - 0.002 * S, -L.pouchH * 0.36, pouchCenterZ + 0.006 * S);
        const sidePocketSnap = makeMesh('side_pocket_snap', new THREE.CylinderGeometry(L.rSnap * 0.85, L.rSnap * 0.85, 0.008 * S, 10), matBrass);
        sidePocketSnap.rotation.z = Math.PI * 0.5;
        sidePocketSnap.position.set(rightX - 0.026 * S, -L.pouchH * 0.42, pouchCenterZ + 0.006 * S);
        const compassBezel = markNamedPart(makeMesh('side_compass_bezel', new THREE.CylinderGeometry(L.rCompass, L.rCompass * 1.06, 0.016 * S, 16), matBrass));
        compassBezel.rotation.z = Math.PI * 0.5;
        compassBezel.position.set(rightX - 0.022 * S, -L.pouchH * 0.66, pouchCenterZ + 0.006 * S);
        packSwayPivot.add(sidePocket, sidePocketFlap, sidePocketSnap, compassBezel);

        mountSurfaceDecal('decal_compass_dial', compassBezel, matCompassDecal, [L.rCompass * 1.76, L.rCompass * 1.76], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: packSwayPivot
        });

        const leftX = L.pouchW * 0.5 + 0.012 * S;
        const sideLoopL = makeMesh('side_webbing_loop_l', makeRoundedBox(0.018 * S, 0.036 * S, 0.028 * S, 0.004 * S, 2, 2.2), matWebbing);
        sideLoopL.position.set(leftX - 0.004 * S, -L.pouchH * 0.24, pouchCenterZ);
        const carabinerPts = [
            [0, 0.024 * S, 0], [0.014 * S, 0.018 * S, 0], [0.018 * S, -0.014 * S, 0],
            [0, -0.026 * S, 0], [-0.014 * S, -0.014 * S, 0], [-0.012 * S, 0.016 * S, 0]
        ];
        const carabiner = markNamedPart(makeMesh('side_carabiner_hook', makeTaperedTube(carabinerPts, 0.0048 * S, 16, 8, { closed: true }), matBrass));
        carabiner.rotation.y = Math.PI * 0.5;
        carabiner.position.set(leftX + 0.008 * S, -L.pouchH * 0.34, pouchCenterZ);

        const chemLoopTop = makeMesh('chemlight_loop_top', makeRoundedBox(0.028 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.2), matWebbing);
        chemLoopTop.position.set(leftX + 0.002 * S, -L.pouchH * 0.52, pouchCenterZ + 0.022 * S);
        const chemLoopBot = makeMesh('chemlight_loop_bot', makeRoundedBox(0.028 * S, 0.016 * S, 0.026 * S, 0.004 * S, 2, 2.2), matWebbing);
        chemLoopBot.position.set(leftX + 0.002 * S, -L.pouchH * 0.72, pouchCenterZ + 0.022 * S);
        const chemCap = makeMesh('tactical_chemlight_cap', new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.022 * S, 10), matCap);
        chemCap.position.set(leftX + 0.008 * S, -L.pouchH * 0.44, pouchCenterZ + 0.022 * S);
        const chemTube = markNamedPart(makeMesh('tactical_chemlight_tube', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.115 * S, 10), matGlow, false));
        chemTube.position.set(leftX + 0.008 * S, -L.pouchH * 0.65, pouchCenterZ + 0.022 * S);
        packSwayPivot.add(sideLoopL, carabiner, chemLoopTop, chemLoopBot, chemCap, chemTube);
    }

    // Sockets & Analytical Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, 0.012 * S, pouchCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', flapLidOffset, [0, 0.066 * S, pouchCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pouch_body', type: 'box', parentNode: packSwayPivot,
        center: [0, pouchCenterY, pouchCenterZ],
        halfExtents: [L.pouchW * (hasSideKit ? 0.64 : 0.52), L.pouchH * 0.52, L.pouchD * 0.55],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid', type: 'box', parentNode: flapLidOffset,
        center: [0, 0.012 * S, pouchCenterZ],
        halfExtents: [L.pouchW * 0.52, 0.055 * S, L.pouchD * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}