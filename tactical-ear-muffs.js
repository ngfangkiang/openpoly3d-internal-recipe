// Asset: tactical_ear_muffs | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Electronic tactical comms ear muffs with folding hinged ear cups, gel seals & optional boom mic.

export const meta = {
    id: 'tactical_ear_muffs',
    name: 'Tactical Ear Muffs',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'foldable_earcups', 'comms_boom_mic'],
    sceneTags: ['tactical', 'military', 'headset', 'ear_muffs', 'wearable', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'midnight_ops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.16, step: 0.02 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasBoomMic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger OD Comms',
            values: { colorway: 'ranger_od', fitClearance: 1.04, foldAmount: 0.0, hasBoomMic: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Range Compact',
            values: { colorway: 'ranger_od', fitClearance: 0.98, foldAmount: 0.85, hasBoomMic: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Coyote Heavy Kit',
            values: { colorway: 'coyote_tan', fitClearance: 1.12, foldAmount: 0.0, hasBoomMic: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Ops Active',
            values: { colorway: 'midnight_ops', fitClearance: 1.04, foldAmount: 0.0, hasBoomMic: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Coyote Low-Profile',
            values: { colorway: 'coyote_tan', fitClearance: 1.06, foldAmount: 0.25, hasBoomMic: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'tactical_comms_radio', 'tactical_chest_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'midnight_ops'], 'ranger_od');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.16, 1.04);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasBoomMic = options.hasBoomMic !== undefined ? Boolean(options.hasBoomMic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, foldAmount, hasBoomMic, nightMode, scale: S });

    const PALETTES = {
        ranger_od: { shell: '#4E5D46', band: '#3A3E36', cushion: '#2B2F33', metal: '#3A414A', accent: '#D4A24C', led: '#56FF7A' },
        coyote_tan: { shell: '#A6885E', band: '#6E563A', cushion: '#34302C', metal: '#434952', accent: '#D4A24C', led: '#FF9E2C' },
        midnight_ops: { shell: '#363C45', band: '#252930', cushion: '#1E2228', metal: '#525B66', accent: '#8FA3B8', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        earInnerX: Math.max(0.168 * S, (clr.innerRx || 0.172) * S),
        crownY: Math.max(0.062 * S, (clr.crownClearY || 0.048) * S + 0.018 * S),
        clampY: -0.052 * S,
        earY: -0.162 * S,
        bandHalfW: 0.030 * S,
        bandThick: 0.014 * S,
        cupH: 0.142 * S,
        cupD: 0.112 * S,
        cupThick: 0.056 * S,
        cushionThick: 0.022 * S,
        rWire: 0.0042 * S,
        rCable: 0.0048 * S,
        rBoom: 0.0052 * S,
        foldRad: foldAmount * (Math.PI * 0.48)
    });

    const matShell = makeMat('mat_muff_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.52, metalness: 0.05, microKind: 'panel_lines'
    });
    const matBand = makeMat('mat_muff_band', 'cloth_accent', {
        color: pal.band, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matCushion = makeMat('mat_muff_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_muff_foam', 'cloth_accent', {
        color: '#23272C', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_muff_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_muff_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLed = makeMat('mat_muff_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const decalCupMat = makeCanvasDecal('mat_muff_cup_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 240, 232, 0.82)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.26);
        ctx.lineTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.82, h * 0.26);
        ctx.stroke();
        ctx.fillStyle = 'rgba(235, 240, 232, 0.86)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TAC-24', w * 0.5, h * 0.56, w * 0.72);
        ctx.font = 'bold 20px monospace';
        ctx.fillStyle = 'rgba(212, 162, 76, 0.92)';
        ctx.fillText('NRR 24dB', w * 0.5, h * 0.78, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.05 });

    const decalBandMat = makeCanvasDecal('mat_muff_band_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = 'rgba(240, 244, 236, 0.90)';
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('COMTAC-V', w * 0.5, h * 0.62, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_muff_shell) matByName.mat_muff_shell.color.set(p.shell);
        if (matByName.mat_muff_band) matByName.mat_muff_band.color.set(p.band);
        if (matByName.mat_muff_cushion) matByName.mat_muff_cushion.color.set(p.cushion);
        if (matByName.mat_muff_metal) matByName.mat_muff_metal.color.set(p.metal);
        if (matByName.mat_muff_accent) matByName.mat_muff_accent.color.set(p.accent);
        if (matByName.mat_muff_led) {
            matByName.mat_muff_led.color.set(p.led);
            setDayEmissive(matByName.mat_muff_led, p.led, 0.22);
            setNightEmissive(matByName.mat_muff_led, p.led, 1.5);
        }
    });

    // ---- 1. Headband Arch, Spring Steel Spine & Crossover Cable ----
    const bandOuterX = L.earInnerX + L.cushionThick + L.cupThick * 0.26;
    const archPts = [];
    const steelPts = [];
    const cablePts = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const ang = Math.PI * (1 - u); // pi (-X) -> 0 (+X)
        const sx = Math.cos(ang);
        const sy = Math.sin(ang);
        const px = sx * bandOuterX;
        const py = L.clampY + sy * (L.crownY - L.clampY);
        archPts.push([px, py, 0]);
        steelPts.push([sx * (bandOuterX + 0.008 * S), L.clampY + sy * (L.crownY - L.clampY + 0.008 * S), 0]);
        cablePts.push([sx * (bandOuterX - 0.003 * S), L.clampY + sy * (L.crownY - L.clampY - 0.004 * S), -L.bandHalfW * 0.78]);
    }

    const headbandPad = markNamedPart(makeMesh(
        'headband_cushion_arch',
        makeTaperedTube(archPts, L.bandHalfW, 24, 10, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }),
        matBand
    ));
    const headbandSpine = markNamedPart(makeMesh(
        'headband_steel_spine',
        makeTaperedTube(steelPts, L.bandHalfW * 0.68, 22, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] }),
        matMetal
    ));
    const crossoverCable = markNamedPart(makeMesh(
        'headband_crossover_cable',
        makeTaperedTube(cablePts, L.rCable, 20, 8),
        matCushion
    ));
    animGroup.add(headbandPad, headbandSpine, crossoverCable);

    // Top crown velcro patch plate + stencil decal
    const crownPlate = markNamedPart(makeMesh(
        'headband_crown_patch',
        makeRoundedBox(0.095 * S, 0.012 * S, L.bandHalfW * 1.48, 0.004 * S, 2, 2.3),
        matBand
    ));
    crownPlate.position.set(0, L.crownY + 0.013 * S, 0);
    animGroup.add(crownPlate);
    mountSurfaceDecal('headband_crown_decal', crownPlate, decalBandMat, [0.076 * S, 0.036 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Headband stitched keeper loops (left & right of crown)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ang = sgn > 0 ? Math.PI * 0.34 : Math.PI * 0.66;
        const kx = Math.cos(ang) * (bandOuterX + 0.003 * S);
        const ky = L.clampY + Math.sin(ang) * (L.crownY - L.clampY + 0.003 * S);
        const keeper = makeMesh(
            `headband_keeper_${tag}`,
            makeRoundedBox(0.018 * S, 0.024 * S, L.bandHalfW * 2.15, 0.005 * S, 2, 2.3),
            matMetal
        );
        keeper.position.set(kx, ky, 0);
        keeper.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(keeper);
    }

    // ---- 2. Reusable Sculpted Geometries for Ear Cups ----
    const cupDomeGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0.001 * S],
        [0.052 * S, 0.012 * S],
        [0.050 * S, 0.028 * S],
        [0.042 * S, 0.044 * S],
        [0.028 * S, 0.054 * S],
        [0, 0.056 * S]
    ], 24, [1.0, 1.0, 1.24], 38);

    const cushionRingGeo = makeLatheProfile([
        [0.028 * S, 0],
        [0.048 * S, 0],
        [0.055 * S, 0.007 * S],
        [0.055 * S, 0.016 * S],
        [0.046 * S, L.cushionThick],
        [0.032 * S, L.cushionThick],
        [0.025 * S, 0.012 * S],
        [0.028 * S, 0]
    ], 24, [1.0, 1.0, 1.24], 42);

    const foamInnerGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.034 * S, 0.009 * S],
        [0, 0.011 * S]
    ], 18, [1.0, 1.0, 1.22], 40);

    const earCupHosts = {};

    // ---- 3. Left (+X) & Right (-X) Clamps, Pivots & Ear Cups ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Headband end-clamp block (stationary on animGroup)
        const clampX = sgn * (bandOuterX + 0.002 * S);
        const clampBlock = markNamedPart(makeMesh(
            `headband_clamp_${side}`,
            makeRoundedBox(0.026 * S, 0.036 * S, L.bandHalfW * 1.95, 0.007 * S, 2, 2.4),
            matMetal
        ));
        clampBlock.position.set(clampX, L.clampY, 0);
        animGroup.add(clampBlock);

        // Dual hex rivets on outer clamp face
        for (const zOff of [-0.014 * S, 0.014 * S]) {
            const bolt = makeMesh(
                `clamp_bolt_${side}_${zOff > 0 ? 'f' : 'b'}`,
                new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.008 * S, 6),
                matAccent
            );
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(clampX + sgn * 0.013 * S, L.clampY, zOff);
            animGroup.add(bolt);
        }

        // Articulated Ear Cup Hinge Pivot (Zeroed Rest Pose)
        const pivotY = L.clampY - 0.018 * S;
        const earPivot = markNamedPart(mountPivotAtLocal(
            `earcup_${side}_pivot`,
            animGroup,
            [clampX, pivotY, 0],
            {
                role: `earcup_fold_${side}`,
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-110, 12] } : { z: [-12, 110] },
                defaultOpenRatio: foldAmount
            }
        ));

        // Sink foldAmount preview into offset group so earcup_*_pivot stays strictly [0,0,0]
        const earHost = makeOffsetGroup(earPivot, `earcup_fold_offset_${side}`, {
            rot: [0, 0, -sgn * L.foldRad]
        });
        earCupHosts[side] = earHost;

        const dropY = L.earY - pivotY;
        const cupInnerLocalX = sgn * (L.earInnerX - Math.abs(clampX));
        const cupShellBaseLocalX = cupInnerLocalX + sgn * L.cushionThick;
        const cupMidLocalX = cupShellBaseLocalX + sgn * (L.cupThick * 0.5);

        // Twin Spring-Steel Guide Wire Bails + Yoke Fork
        for (const zSign of [-1, 1]) {
            const zTop = zSign * 0.014 * S;
            const zFork = zSign * (L.cupD * 0.54);
            const wirePts = [
                [0, 0.010 * S, zTop],
                [sgn * 0.004 * S, dropY * 0.36, zTop * 1.35],
                [cupMidLocalX + sgn * 0.008 * S, dropY * 0.68, zFork],
                [cupMidLocalX, dropY, zFork * 0.94]
            ];
            const wireBail = makeMesh(
                `wire_bail_${side}_${zSign > 0 ? 'f' : 'b'}`,
                makeTaperedTube(wirePts, L.rWire, 14, 8),
                matMetal
            );
            const trunnionBoss = makeMesh(
                `yoke_trunnion_${side}_${zSign > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3),
                matMetal
            );
            trunnionBoss.position.set(cupMidLocalX, dropY, zFork * 0.90);
            earHost.add(wireBail, trunnionBoss);
        }

        // Rubber strain-relief collar at hinge knuckle
        const grommet = makeMesh(
            `hinge_grommet_${side}`,
            makeRoundedBox(0.020 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.3),
            matCushion
        );
        grommet.position.set(0, -0.004 * S, 0);
        earHost.add(grommet);

        // Primary Acoustic Ear Cup Shell (outward along +/-X)
        const cupShell = markNamedPart(makeMesh(`earcup_shell_${side}`, cupDomeGeo, matShell));
        cupShell.rotation.z = -sgn * Math.PI * 0.5;
        cupShell.rotation.x = Math.PI * 0.5;
        cupShell.position.set(cupShellBaseLocalX, dropY, 0);
        earHost.add(cupShell);

        // Recessed Outer Tactical Plate + Decal
        const recessFace = side === 'l' ? '+x' : '-x';
        const cupPlate = markNamedPart(makeMesh(
            `earcup_recess_${side}`,
            makeRecessedPanel(0.014 * S, 0.072 * S, 0.056 * S, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: recessFace }),
            matMetal
        ));
        cupPlate.position.set(cupShellBaseLocalX + sgn * (L.cupThick - 0.008 * S), dropY + 0.004 * S, -0.004 * S);
        earHost.add(cupPlate);

        mountSurfaceDecal(`earcup_decal_${side}`, cupPlate, decalCupMat, [0.044 * S, 0.054 * S], {
            face: recessFace, surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.004 * S, parent: earHost
        });

        // Plush Gel Ear Cushion (inner face toward head)
        const cupCushion = markNamedPart(makeMesh(`earcup_cushion_${side}`, cushionRingGeo, matCushion));
        cupCushion.rotation.z = sgn * Math.PI * 0.5;
        cupCushion.rotation.x = Math.PI * 0.5;
        cupCushion.position.set(cupShellBaseLocalX + sgn * 0.002 * S, dropY, 0);
        earHost.add(cupCushion);

        // Matte Acoustic Driver Foam inside ear cup
        const cupFoam = makeMesh(`earcup_foam_${side}`, foamInnerGeo, matFoam);
        cupFoam.rotation.z = sgn * Math.PI * 0.5;
        cupFoam.rotation.x = Math.PI * 0.5;
        cupFoam.position.set(cupShellBaseLocalX - sgn * 0.002 * S, dropY, 0);
        earHost.add(cupFoam);

        // Forward-Facing Ambient Sound-Pickup Microphone Pod + Windscreen Grille
        const ambPod = makeMesh(
            `ambient_mic_pod_${side}`,
            makeRoundedBox(0.020 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        ambPod.position.set(cupShellBaseLocalX + sgn * 0.028 * S, dropY - 0.014 * S, L.cupD * 0.42);
        const ambGrille = makeMesh(
            `ambient_mic_grille_${side}`,
            new THREE.CylinderGeometry(0.0072 * S, 0.0072 * S, 0.006 * S, 8),
            matAccent
        );
        ambGrille.rotation.x = Math.PI * 0.5;
        ambGrille.position.set(cupShellBaseLocalX + sgn * 0.028 * S, dropY - 0.014 * S, L.cupD * 0.42 + 0.012 * S);
        earHost.add(ambPod, ambGrille);

        // Asymmetric Tactical Controls (Right: Battery Cap + Volume Rockers + Status LED | Left: Comms Jack + Downlead)
        if (side === 'r') {
            const battCapGeo = makeLatheProfile([
                [0, 0],
                [0.015 * S, 0],
                [0.016 * S, 0.006 * S],
                [0.014 * S, 0.013 * S],
                [0, 0.014 * S]
            ], 12);
            const battCap = markNamedPart(makeMesh('battery_cap_r', battCapGeo, matMetal));
            battCap.rotation.z = Math.PI * 0.5;
            battCap.position.set(cupShellBaseLocalX + sgn * 0.034 * S, dropY - 0.022 * S, -0.024 * S);

            const volUp = makeMesh('vol_btn_up_r', makeRoundedBox(0.010 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.2), matCushion);
            volUp.position.set(cupShellBaseLocalX + sgn * 0.044 * S, dropY + 0.024 * S, 0.024 * S);
            const volDn = makeMesh('vol_btn_dn_r', makeRoundedBox(0.010 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.2), matCushion);
            volDn.position.set(cupShellBaseLocalX + sgn * 0.044 * S, dropY + 0.006 * S, 0.024 * S);

            const ledBezel = makeMesh('status_led_bezel_r', new THREE.CylinderGeometry(0.0058 * S, 0.0065 * S, 0.006 * S, 8), matMetal);
            ledBezel.rotation.z = Math.PI * 0.5;
            ledBezel.position.set(cupShellBaseLocalX + sgn * 0.046 * S, dropY + 0.036 * S, 0.004 * S);
            const ledLens = markNamedPart(makeMesh('status_led_r', new THREE.SphereGeometry(0.0042 * S, 10, 8), matLed, false));
            ledLens.position.set(cupShellBaseLocalX + sgn * 0.049 * S, dropY + 0.036 * S, 0.004 * S);

            earHost.add(battCap, volUp, volDn, ledBezel, ledLens);
        } else {
            // Left Cup: NATO U-174 Comms Downlead Jack & Short Coiled Stub
            const jackHousing = markNamedPart(makeMesh(
                'comms_jack_housing_l',
                makeRoundedBox(0.022 * S, 0.022 * S, 0.005 * S, 2, 2.3),
                matMetal
            ));
            jackHousing.position.set(cupShellBaseLocalX + sgn * 0.024 * S, dropY - L.cupH * 0.44, -0.016 * S);

            const pttStub = makeMesh(
                'comms_downlead_stub_l',
                makeTaperedTube([
                    [cupShellBaseLocalX + sgn * 0.024 * S, dropY - L.cupH * 0.48, -0.016 * S],
                    [cupShellBaseLocalX + sgn * 0.022 * S, dropY - L.cupH * 0.62, -0.024 * S],
                    [cupShellBaseLocalX + sgn * 0.014 * S, dropY - L.cupH * 0.72, -0.036 * S]
                ], [0.0065 * S, 0.0052 * S, 0.0048 * S], 10, 8),
                matCushion
            );
            const pttRing = makeMesh('comms_jack_ring_l', new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.006 * S, 8), matAccent);
            pttRing.position.set(cupShellBaseLocalX + sgn * 0.024 * S, dropY - L.cupH * 0.52, -0.018 * S);
            earHost.add(jackHousing, pttStub, pttRing);

            // Optional Articulated Comms Boom Microphone (structure knob)
            if (hasBoomMic) {
                const boomPivot = markNamedPart(mountPivotAtLocal(
                    'boom_mic_pivot',
                    earHost,
                    [cupShellBaseLocalX + sgn * 0.032 * S, dropY - 0.024 * S, L.cupD * 0.34],
                    {
                        role: 'comms_boom_mic',
                        kind: 'rigid_pivot',
                        order: 'YXZ',
                        axes: ['x', 'y'],
                        limitsDeg: { x: [-85, 15], y: [-25, 25] }
                    }
                ));

                const boomBoss = makeMesh(
                    'boom_mic_boss',
                    new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.016 * S, 10),
                    matMetal
                );
                boomBoss.rotation.z = Math.PI * 0.5;
                boomPivot.add(boomBoss);

                const boomPts = [
                    [0, 0, 0],
                    [0.014 * S, -0.010 * S, 0.056 * S],
                    [-0.018 * S, -0.022 * S, 0.128 * S],
                    [-0.088 * S, -0.026 * S, 0.172 * S],
                    [-0.145 * S, -0.024 * S, 0.184 * S]
                ];
                const boomArm = markNamedPart(makeMesh(
                    'boom_mic_arm',
                    makeTaperedTube(boomPts, [L.rBoom * 1.25, L.rBoom, L.rBoom * 0.92, L.rBoom * 0.88, L.rBoom * 0.85], 16, 8),
                    matMetal
                ));

                const windScreenGeo = makeLatheProfile([
                    [0, 0],
                    [0.011 * S, 0.004 * S],
                    [0.013 * S, 0.016 * S],
                    [0.012 * S, 0.030 * S],
                    [0.008 * S, 0.038 * S],
                    [0, 0.041 * S]
                ], 14);
                const boomFoam = markNamedPart(makeMesh('boom_mic_windscreen', windScreenGeo, matFoam));
                boomFoam.position.set(-0.142 * S, -0.024 * S, 0.184 * S);
                boomFoam.rotation.z = Math.PI * 0.5;

                const boomCollar = makeMesh(
                    'boom_mic_collar',
                    new THREE.CylinderGeometry(0.0088 * S, 0.008 * S, 10),
                    matAccent
                );
                boomCollar.position.set(-0.140 * S, -0.024 * S, 0.184 * S);
                boomCollar.rotation.z = Math.PI * 0.5;

                boomPivot.add(boomArm, boomFoam, boomCollar);
            }
        }

        // Analytical OBB Collider per articulated ear cup
        addCollider({
            name: `col_earcup_${side}`,
            type: 'box',
            parentNode: earHost,
            center: [cupMidLocalX, dropY, 0],
            halfExtents: [(L.cupThick + L.cushionThick) * 0.52, L.cupH * 0.52, L.cupD * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 4. Sockets & Headband Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_headband',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.crownY + L.clampY) * 0.5 + 0.012 * S, 0],
        halfExtents: [bandOuterX + 0.02 * S, (L.crownY - L.clampY) * 0.55, L.bandHalfW * 1.4],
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