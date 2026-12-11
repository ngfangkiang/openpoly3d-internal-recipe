// Asset: tactical_thigh_holster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Articulated Level-III tactical drop-leg thigh holster with retention hood, sliding mag caddy & thigh straps

export const meta = {
    id: 'tactical_thigh_holster',
    name: 'Tactical Thigh Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_thigh', 'openable_retention_hood', 'holster_sidearm'],
    sceneTags: ['tactical', 'holster', 'thigh', 'wearable', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'stealth_obsidian', 'desert_coyote'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasMagPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Drop-Leg Rig',
            values: { colorway: 'ranger_olive', fitClearance: 1.0, strapMode: 'worn', hasMagPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Low-Profile',
            values: { colorway: 'stealth_obsidian', fitClearance: 0.9, strapMode: 'tucked', hasMagPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Armor Coyote',
            values: { colorway: 'desert_coyote', fitClearance: 1.2, strapMode: 'worn', hasMagPouch: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Ready Draw',
            values: { colorway: 'stealth_obsidian', fitClearance: 1.05, strapMode: 'worn', hasMagPouch: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'MOLLE Belt Mount',
            values: { colorway: 'desert_coyote', fitClearance: 1.1, strapMode: 'tucked', hasMagPouch: true, openAmount: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_utility_belt', 'tactical_sidearm_pistol', 'tactical_chest_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_obsidian', 'desert_coyote'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasMagPouch = options.hasMagPouch !== undefined ? Boolean(options.hasMagPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, hasMagPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { shell: '#3B5241', pad: '#2A2F36', webbing: '#4F5D46', rubber: '#1E2329', metal: '#8E9BA8', brass: '#D4A24C', led: '#00E5FF', decalBg: '#2B3B2F' },
        stealth_obsidian: { shell: '#2D333B', pad: '#1C2026', webbing: '#3B424D', rubber: '#171A1F', metal: '#A3B0BD', brass: '#B8934A', led: '#FF3B6B', decalBg: '#20252C' },
        desert_coyote: { shell: '#B59467', pad: '#453A2E', webbing: '#8F7350', rubber: '#26211C', metal: '#7E8791', brass: '#D4A24C', led: '#FF9E2C', decalBg: '#6B563B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance
    });

    const L = strictLayout({
        S,
        fitClearance,
        rThigh: 0.095 * S * fitClearance,
        mountZ: Math.max(0.008 * S, (clr.mountZ || 0.01) * S),
        platformW: 0.215 * S,
        platformH: 0.255 * S,
        platformThick: 0.018 * S,
        shellW: 0.102 * S,
        shellH: 0.215 * S,
        shellD: 0.086 * S,
        shellX: 0.018 * S,
        shellY: 0.004 * S,
        shellZ: 0.062 * S,
        hoodHingeY: 0.096 * S,
        hoodHingeZ: 0.028 * S,
        pouchX: -0.068 * S,
        pouchY: -0.012 * S,
        pouchZ: 0.050 * S,
        pouchW: 0.056 * S,
        pouchH: 0.148 * S,
        pouchD: 0.052 * S,
        strapUpperY: 0.078 * S,
        strapLowerY: -0.078 * S,
        hangerTopY: 0.235 * S,
        rPin: 0.012 * S,
        rDial: 0.017 * S,
        rLight: 0.011 * S
    });

    const matShell = makeMat('mat_holster_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPad = makeMat('mat_shroud_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWebbing = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLed = makeMat('mat_led_accent', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_holster_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('L3-TAC', w * 0.5, 86, w - 52);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('OPS-07 // LOCK', w * 0.5, 126, w - 52);
        ctx.fillStyle = '#D0D8E0';
        for (let i = 0; i < 12; i++) {
            const bw = (i % 3 === 0) ? 10 : 5;
            ctx.fillRect(42 + i * 14, 152, bw, 46);
        }
        ctx.fillStyle = pal.led;
        ctx.fillRect(42, 212, w - 84, 12);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_holster_shell) matByName.mat_holster_shell.color.set(p.shell);
        if (matByName.mat_shroud_pad) matByName.mat_shroud_pad.color.set(p.pad);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.webbing);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(p.led);
            setDayEmissive(matByName.mat_led_accent, p.led, 0.22);
            setNightEmissive(matByName.mat_led_accent, p.led, 1.45);
        }
    });

    // 1. Primary Structural Sway Pivot (anchored at upper mounting hub)
    const holsterPivot = markNamedPart(mountPivotAtLocal('holster_sway_pivot', animGroup, [0, 0, 0], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 12], z: [-6, 6] }
    }));

    // 2. Curved Thigh Drop-Leg Shroud Platform (conforms to outer thigh at z = 0)
    const shroudPlate = markNamedPart(makeMesh(
        'thigh_shroud_plate',
        makeCurvedPatch(L.platformW, L.platformH, L.platformThick, 0.24 / L.fitClearance, 0.04, { segX: 10, segY: 8, oval: 0.18 }),
        matPad
    ));
    shroudPlate.position.set(0, 0, L.mountZ);
    holsterPivot.add(shroudPlate);

    // Outer molded polymer reinforcement frame over shroud
    const shroudFrame = makeMesh(
        'thigh_shroud_frame',
        makeCurvedPatch(L.platformW * 0.88, L.platformH * 0.86, 0.012 * S, 0.22 / L.fitClearance, 0.03, { segX: 8, segY: 6, oval: 0.14 }),
        matShell
    );
    shroudFrame.position.set(0, 0, L.mountZ + 0.011 * S);
    holsterPivot.add(shroudFrame);

    // Breathable EVA back-pad ribs on -Z face (Back-3/4 visual detail)
    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(
            `eva_back_rib_${i + 2}`,
            makeRoundedBox(L.platformW * 0.68, 0.042 * S, 0.012 * S, 0.005 * S, 2, 2.3),
            matRubber
        );
        rib.position.set(0, i * 0.068 * S, L.mountZ - 0.010 * S);
        holsterPivot.add(rib);
    }

    // Back-side recessed mounting hardware nuts (4 chunky bolts)
    for (const [bx, by] of [[-0.056, 0.062], [0.056, 0.062], [-0.056, -0.062], [0.056, -0.062]]) {
        const nut = makeMesh(
            `shroud_back_nut_${bx > 0 ? 'r' : 'l'}_${by > 0 ? 't' : 'b'}`,
            makeLatheProfile([[0, -0.004 * S], [0.009 * S, -0.004 * S], [0.009 * S, 0.004 * S], [0, 0.004 * S]], 6),
            matMetal
        );
        nut.rotation.x = Math.PI * 0.5;
        nut.position.set(bx * S, by * S, L.mountZ - 0.013 * S);
        holsterPivot.add(nut);
    }

    // 3. Molded Kydex Main Holster Shell (V-tapered: wider at receiver top, narrower at muzzle)
    const holsterBody = markNamedPart(makeMesh(
        'kydex_holster_shell',
        makeRoundedBox(L.shellW, L.shellH, L.shellD, 0.016 * S, { segments: 3, smoothness: 2.4, taper: 1.24, taperAnchor: 'bottom' }),
        matShell
    ));
    holsterBody.position.set(L.shellX, L.shellY, L.shellZ);
    holsterPivot.add(holsterBody);

    // Recessed Top Draw Cavity (Top-Down view detail: dark suede-lined weapon channel)
    const drawCavity = makeMesh(
        'holster_draw_cavity',
        makeRecessedPanel(L.shellW * 0.84, 0.026 * S, L.shellD * 0.82, 0.011 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' }),
        matRubber
    );
    drawCavity.position.set(L.shellX, L.shellY + L.shellH * 0.5 - 0.004 * S, L.shellZ);
    holsterPivot.add(drawCavity);

    // Sculpted Trigger-Guard Relief Bulge & Sight Channel Spine on +Z face
    const sightSpine = makeMesh(
        'holster_sight_channel',
        makeRoundedBox(0.036 * S, L.shellH * 0.86, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.3, taper: 1.15, taperAnchor: 'bottom' }),
        matShell
    );
    sightSpine.position.set(L.shellX, L.shellY + 0.006 * S, L.shellZ + L.shellD * 0.45);
    holsterPivot.add(sightSpine);

    // Muzzle Drain Collar & Bottom Cap
    const muzzleCollar = makeMesh(
        'holster_muzzle_collar',
        makeRoundedBox(L.shellW * 0.78, 0.026 * S, L.shellD * 0.76, 0.008 * S, 2, 2.3),
        matPad
    );
    muzzleCollar.position.set(L.shellX, L.shellY - L.shellH * 0.5 + 0.006 * S, L.shellZ);
    holsterPivot.add(muzzleCollar);

    // Side Retention Tension Dial & Chunky Brass Screws (+X side of holster)
    const tensionDial = markNamedPart(makeMesh(
        'retention_tension_dial',
        makeLatheProfile([
            [0, -0.006 * S], [L.rDial, -0.006 * S], [L.rDial, 0.007 * S],
            [L.rDial * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 10),
        matBrass
    ));
    tensionDial.rotation.z = -Math.PI * 0.5;
    tensionDial.position.set(L.shellX + L.shellW * 0.52, L.shellY - 0.022 * S, L.shellZ + 0.008 * S);
    holsterPivot.add(tensionDial);

    for (const sy of [0.052, -0.068]) {
        const bolt = makeMesh(
            `kydex_brass_bolt_${sy > 0 ? 'top' : 'bot'}`,
            makeLatheProfile([[0, -0.005 * S], [0.009 * S, -0.005 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]], 6),
            matBrass
        );
        bolt.rotation.z = -Math.PI * 0.5;
        bolt.position.set(L.shellX + L.shellW * 0.53, L.shellY + sy * S, L.shellZ - 0.012 * S);
        holsterPivot.add(bolt);
    }

    // Thumb-Break Release Paddle & Localized Tactical LED Lock Indicator
    const lockHousing = makeMesh(
        'retention_lock_housing',
        makeRoundedBox(0.030 * S, 0.048 * S, 0.026 * S, 0.006 * S, 2, 2.3),
        matRubber
    );
    lockHousing.position.set(L.shellX + L.shellW * 0.44, L.shellY + 0.062 * S, L.shellZ + 0.026 * S);
    holsterPivot.add(lockHousing);

    const statusLed = makeMesh(
        'retention_status_led',
        makeRoundedBox(0.014 * S, 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.0),
        matLed,
        false
    );
    statusLed.position.set(L.shellX + L.shellW * 0.48, L.shellY + 0.062 * S, L.shellZ + 0.036 * S);
    holsterPivot.add(statusLed);

    // Mount Tactical Serial Patch Decal on outer Kydex spine
    mountSurfaceDecal('holster_id_decal', sightSpine, matDecal, [0.028 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.015 * S]
    });

    // 4. Articulated Level-III Retention Hood (lid_pivot at upper-rear rim, -X flips open)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', holsterPivot, [L.shellX, L.hoodHingeY, L.hoodHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const hoodOpenRad = -openAmount * (100 * Math.PI / 180);
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', [hoodOpenRad, 0, 0]);

    // Twin trunnion pivot knuckles anchoring the retention hood
    for (const sgn of [-1, 1]) {
        const trunnion = makeMesh(
            `hood_trunnion_${sgn > 0 ? 'r' : 'l'}`,
            makeLatheProfile([[0, -0.009 * S], [L.rPin, -0.009 * S], [L.rPin, 0.009 * S], [0, 0.009 * S]], 10),
            matMetal
        );
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(sgn * (L.shellW * 0.53), 0, 0);
        lidOffset.add(trunnion);
    }

    // Sculpted U-arch polymer retention bail curving over the top of the draw cavity
    const hoodPts = [
        [-L.shellW * 0.52, 0, 0],
        [-L.shellW * 0.50, 0.044 * S, 0.016 * S],
        [-L.shellW * 0.24, 0.064 * S, 0.042 * S],
        [0, 0.068 * S, 0.050 * S],
        [L.shellW * 0.24, 0.064 * S, 0.042 * S],
        [L.shellW * 0.50, 0.044 * S, 0.016 * S],
        [L.shellW * 0.52, 0, 0]
    ];
    const hoodArch = markNamedPart(makeMesh(
        'retention_hood_arch',
        makeTaperedTube(hoodPts, 0.011 * S, 18, 8, { profile: 'strap', aspect: 1.85, normalHint: [0, 0, 1] }),
        matPad
    ));
    lidOffset.add(hoodArch);

    // Knurled Thumb-Push Release Tab on the hood crest
    const hoodTab = makeMesh(
        'retention_hood_thumb_tab',
        makeRoundedBox(0.032 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.2),
        matRubber
    );
    hoodTab.position.set(0.022 * S, 0.072 * S, 0.052 * S);
    lidOffset.add(hoodTab);

    // 5. Asymmetric Spare Magazine & Pen-Light Caddy (hasMagPouch structure knob)
    if (hasMagPouch) {
        const magPouchBody = markNamedPart(makeMesh(
            'mag_pouch_body',
            makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, 2, 2.3),
            matWebbing
        ));
        magPouchBody.position.set(L.pouchX, L.pouchY, L.pouchZ);
        holsterPivot.add(magPouchBody);

        // Two MOLLE reinforcement bands wrapping the mag pouch
        for (const my of [-0.032, 0.028]) {
            const band = makeMesh(
                `mag_pouch_molle_${my > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(L.pouchW + 0.008 * S, 0.022 * S, L.pouchD + 0.008 * S, 0.005 * S, 2, 2.2),
                matPad
            );
            band.position.set(L.pouchX, L.pouchY + my * S, L.pouchZ);
            holsterPivot.add(band);
        }

        // Sliding Spare Magazine Insert (prismatic_slide)
        const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', holsterPivot, [L.pouchX, L.pouchY + L.pouchH * 0.42, L.pouchZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, 0.075 * S] }, defaultOpenRatio: openAmount
        }));
        const slideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', [0, 0, 0], [0, openAmount * 0.048 * S, 0]);

        const spareMagCore = makeMesh(
            'spare_mag_insert',
            makeRoundedBox(L.pouchW * 0.72, 0.078 * S, L.pouchD * 0.68, 0.006 * S, 2, 2.1),
            matMetal
        );
        spareMagCore.position.set(0, 0.012 * S, 0);
        const spareMagFloorplate = makeMesh(
            'spare_mag_floorplate',
            makeRoundedBox(L.pouchW * 0.84, 0.018 * S, L.pouchD * 0.82, 0.005 * S, 2, 2.2),
            matRubber
        );
        spareMagFloorplate.position.set(0, 0.052 * S, 0.002 * S);
        const magDot = makeMesh(
            'spare_mag_witness_dot',
            makeLatheProfile([[0, -0.003 * S], [0.005 * S, -0.003 * S], [0.005 * S, 0.004 * S], [0, 0.004 * S]], 8),
            matLed,
            false
        );
        magDot.rotation.x = Math.PI * 0.5;
        magDot.position.set(0, 0.052 * S, L.pouchD * 0.42);
        slideOffset.add(spareMagCore, spareMagFloorplate, magDot);

        // Mini Tactical Chem-Light / Pen-Light clipped alongside mag pouch
        const lightBody = makeMesh(
            'tactical_penlight_body',
            makeLatheProfile([
                [0, -0.062 * S], [L.rLight * 0.85, -0.062 * S], [L.rLight * 0.92, 0.042 * S],
                [L.rLight * 1.15, 0.046 * S], [L.rLight * 1.15, 0.064 * S], [0, 0.064 * S]
            ], 10),
            matMetal
        );
        lightBody.position.set(L.pouchX - L.pouchW * 0.52, L.pouchY + 0.008 * S, L.pouchZ + 0.006 * S);
        holsterPivot.add(lightBody);

        const lightClip = makeStrutBetween(
            'penlight_clip_bracket',
            [L.pouchX - L.pouchW * 0.35, L.pouchY + 0.012 * S, L.pouchZ + 0.004 * S],
            [L.pouchX - L.pouchW * 0.52, L.pouchY + 0.012 * S, L.pouchZ + 0.006 * S],
            0.007 * S, matRubber, { embed: 0.008 * S, parent: holsterPivot }
        );
        void lightClip;
    }

    // 6. Dual Thigh Leg Straps & Belt Drop-Hanger vs Tucked MOLLE Plate (strapMode knob)
    if (strapMode === 'worn') {
        const strapsGroup = markNamedPart(makeGroup('thigh_strap_harness'));
        animGroup.add(strapsGroup);

        for (const [idx, sy] of [L.strapUpperY, L.strapLowerY].entries()) {
            const loopPts = [];
            const steps = 16;
            for (let i = 0; i <= steps; i++) {
                const ang = (i / steps) * Math.PI * 2;
                const px = Math.sin(ang) * (L.rThigh + 0.012 * S);
                const pz = -L.rThigh + Math.cos(ang) * (L.rThigh + 0.012 * S);
                loopPts.push([px, sy, pz]);
            }
            const strapMesh = makeMesh(
                `thigh_leg_strap_${idx + 1}`,
                makeTaperedTube(loopPts, 0.014 * S, 24, 6, { profile: 'strap', aspect: 2.3, closed: true, normalHint: [0, 1, 0] }),
                matWebbing
            );
            strapsGroup.add(strapMesh);

            // Quick-release polymer side-squeeze buckle on the front-outer arc
            const buckle = makeMesh(
                `strap_qr_buckle_${idx + 1}`,
                makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.3),
                matPad
            );
            buckle.position.set(-L.rThigh * 0.88, sy, -L.rThigh * 0.42);
            buckle.rotation.y = -Math.PI * 0.34;
            strapsGroup.add(buckle);

            // Metallic tri-glide tension keeper on the rear arc
            const keeper = makeMesh(
                `strap_metal_keeper_${idx + 1}`,
                makeRoundedBox(0.022 * S, 0.040 * S, 0.014 * S, 0.004 * S, 2, 2.2),
                matMetal
            );
            keeper.position.set(L.rThigh * 0.88, sy, -L.rThigh * 0.45);
            keeper.rotation.y = Math.PI * 0.34;
            strapsGroup.add(keeper);
        }

        // Vertical Drop-Leg Belt Hanger Strap & Swivel Belt Loop
        const hangerStrap = makeMesh(
            'drop_belt_hanger_strap',
            makeRoundedBox(0.048 * S, 0.135 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        hangerStrap.position.set(0, L.platformH * 0.5 + 0.052 * S, L.mountZ + 0.004 * S);
        holsterPivot.add(hangerStrap);

        const swivelBuckle = makeMesh(
            'drop_hanger_swivel_buckle',
            makeRoundedBox(0.062 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.3),
            matPad
        );
        swivelBuckle.position.set(0, L.platformH * 0.5 + 0.012 * S, L.mountZ + 0.008 * S);
        holsterPivot.add(swivelBuckle);

        const beltLoop = makeMesh(
            'duty_belt_loop_keeper',
            makeRoundedBox(0.056 * S, 0.054 * S, 0.028 * S, 0.008 * S, 2, 2.3),
            matRubber
        );
        beltLoop.position.set(0, L.hangerTopY - 0.014 * S, L.mountZ - 0.004 * S);
        holsterPivot.add(beltLoop);

        const beltDring = makeMesh(
            'duty_belt_d_ring',
            makeRoundedBox(0.044 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.2),
            matMetal
        );
        beltDring.position.set(0, L.hangerTopY - 0.044 * S, L.mountZ + 0.006 * S);
        holsterPivot.add(beltDring);

        addCollider({
            name: 'col_thigh_straps', type: 'capsule', parentNode: animGroup,
            center: [0, 0, -L.rThigh], radius: L.rThigh + 0.022 * S, height: L.platformH * 0.85, axis: 'y', layer: 'equipment'
        });
    } else {
        // Compact Tucked MOLLE / Quick-Lock Belt Paddle on -Z face
        const molleBackplate = markNamedPart(makeMesh(
            'molle_tucked_backplate',
            makeRoundedBox(0.115 * S, 0.165 * S, 0.016 * S, 0.006 * S, 2, 2.3),
            matPad
        ));
        molleBackplate.position.set(0, 0.01 * S, L.mountZ - 0.016 * S);
        holsterPivot.add(molleBackplate);

        for (const mx of [-0.032, 0.032]) {
            const clip = makeMesh(
                `molle_malice_clip_${mx > 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.024 * S, 0.145 * S, 0.014 * S, 0.004 * S, 2, 2.2),
                matMetal
            );
            clip.position.set(mx * S, 0.01 * S, L.mountZ - 0.024 * S);
            holsterPivot.add(clip);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('hip_holster_r', holsterPivot, [L.shellX, L.shellY + L.shellH * 0.42, L.shellZ], [0, 0, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });

    addCollider({
        name: 'col_holster_body', type: 'box', parentNode: holsterPivot,
        center: [0, 0, L.shellZ * 0.72],
        halfExtents: [L.platformW * 0.54, L.platformH * 0.54, L.shellD * 0.68],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_retention_hood', type: 'box', parentNode: lidPivot,
        center: [0, 0.036 * S, 0.028 * S],
        halfExtents: [L.shellW * 0.55, 0.038 * S, 0.036 * S],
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