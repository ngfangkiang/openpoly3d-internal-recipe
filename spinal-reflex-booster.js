// Asset: spinal_reflex_booster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'spinal_reflex_booster',
    name: 'Spinal Reflex Booster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'deployable_cooling_fins', 'neural_overclock'],
    sceneTags: ['cyberware', 'spinal', 'booster', 'scifi', 'wearable', 'back_mount', 'backpack'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_titanium', options: ['cyber_titanium', 'militech_obsidian', 'arasaka_crimson'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        vertebraCount: { type: 'number', group: 'proportion', default: 6, min: 5, max: 8, step: 1 },
        hasHeatSinks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyber Titanium Overdrive', values: { colorway: 'cyber_titanium', strapMode: 'worn', vertebraCount: 6, hasHeatSinks: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Dermal Implant', values: { colorway: 'militech_obsidian', strapMode: 'tucked', vertebraCount: 5, hasHeatSinks: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Max Overclock', values: { colorway: 'arasaka_crimson', strapMode: 'worn', vertebraCount: 8, hasHeatSinks: true, openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Synaptic Surge', values: { colorway: 'cyber_titanium', strapMode: 'worn', vertebraCount: 7, hasHeatSinks: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Bare Spine', values: { colorway: 'militech_obsidian', strapMode: 'tucked', vertebraCount: 7, hasHeatSinks: true, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_tactical_visor', 'neural_wrist_deck', 'exo_shoulder_pauldron', 'stim_injector_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_titanium', 'militech_obsidian', 'arasaka_crimson'], 'cyber_titanium');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const vertebraCount = clampInt(options.vertebraCount, 5, 8, 6);
    const hasHeatSinks = options.hasHeatSinks !== undefined ? Boolean(options.hasHeatSinks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, vertebraCount, hasHeatSinks, openAmount, nightMode, scale: S });

    const PALETTES = {
        cyber_titanium: { armor: '#C4CED8', frame: '#363D47', metal: '#D4A24C', strap: '#3E4652', core: '#00E5FF', stim: '#56E39F' },
        militech_obsidian: { armor: '#434A54', frame: '#262B33', metal: '#B8C4D0', strap: '#2F343D', core: '#FF9E2C', stim: '#00E5FF' },
        arasaka_crimson: { armor: '#B83342', frame: '#2B2E36', metal: '#D4A24C', strap: '#382B2E', core: '#FF3B6B', stim: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_titanium;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const spineLen = (0.36 + (vertebraCount - 5) * 0.048) * S;
    const mountZ = Math.max(0.022 * S, (clr.mountZ || 0.022) * S);
    const swayY = 0.14 * S;

    const L = strictLayout({
        S,
        vertebraCount,
        mountZ,
        swayY,
        spineLen,
        spineTopY: 0.02 * S,
        spineBotY: -spineLen + 0.02 * S,
        spineZ: 0.044 * S,
        hubW: 0.185 * S,
        hubH: 0.155 * S,
        hubD: 0.072 * S,
        hubY: 0.005 * S,
        hubZ: 0.056 * S,
        lidY: 0.082 * S,
        lidZ: 0.032 * S,
        slideMaxY: 0.095 * S,
        lumbarY: -spineLen - 0.015 * S,
        rTank: 0.042 * S,
        rSpine: 0.024 * S,
        rBolt: 0.0075 * S,
        rCable: 0.0085 * S,
        rVial: 0.014 * S,
        finX: 0.094 * S,
        finY: -0.02 * S,
        finZ: 0.052 * S
    });

    const matArmor = makeMat('mat_chassis_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_dark_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.08, microTexture: true, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_strap_leather', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matGlass = makeMat('mat_glass_vial', 'glass_clear', {
        color: '#AEE8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matCore = makeMat('mat_neural_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matStim = makeMat('mat_stim_fluid', 'emissive_core', {
        color: pal.stim, roughness: 0.16, metalness: 0.08,
        emissive: pal.stim, emissiveIntensity: nightMode ? 1.05 : 0.22,
        dayEmissive: pal.stim, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.stim, nightEmissiveIntensity: 1.05
    });

    const matDecalTelemetry = makeCanvasDecal('mat_decal_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('NEURAL MK-IV', 34, 72, w - 68);
        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('SYNC 98.4%', 34, 120, w - 68);
        ctx.beginPath();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 6;
        const midY = h * 0.64;
        for (let i = 0; i <= 24; i++) {
            const px = 34 + (i / 24) * (w - 68);
            const spike = (i === 8 || i === 16) ? -48 : (i === 10 || i === 18) ? 34 : Math.sin(i * 1.1) * 10;
            if (i === 0) ctx.moveTo(px, midY + spike);
            else ctx.lineTo(px, midY + spike);
        }
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(34, h - 76, (w - 68) * 0.72, 24);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.strokeRect(34, h - 76, w - 68, 24);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.1 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.1
    });

    const matDecalGauge = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#141B24';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#FF3B6B' : '#00E5FF';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r - 28), cy + Math.sin(ang) * (r - 28));
            ctx.lineTo(cx + Math.cos(ang) * (r - 12), cy + Math.sin(ang) * (r - 12));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(Math.PI * 1.85) * (r - 36), cy + Math.sin(Math.PI * 1.85) * (r - 36));
        ctx.stroke();
        ctx.fillStyle = '#E8F0F8';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.12,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_titanium;
        if (matByName.mat_chassis_armor) matByName.mat_chassis_armor.color.set(p.armor);
        if (matByName.mat_dark_frame) matByName.mat_dark_frame.color.set(p.frame);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
        if (matByName.mat_neural_core) {
            matByName.mat_neural_core.color.set(p.core);
            setDayEmissive(matByName.mat_neural_core, p.core, 0.35);
            setNightEmissive(matByName.mat_neural_core, p.core, 1.45);
        }
        if (matByName.mat_stim_fluid) {
            matByName.mat_stim_fluid.color.set(p.stim);
            setDayEmissive(matByName.mat_stim_fluid, p.stim, 0.22);
            setNightEmissive(matByName.mat_stim_fluid, p.stim, 1.05);
        }
    });

    // ---- 1. Dermal Interface Base Plate & Conformed Straps (mounted on animGroup at z = 0) ----
    const basePlate = markNamedPart(makeMesh('dermal_mount_plate', makeRoundedBox(0.16 * S, 0.28 * S, 0.024 * S, 0.008 * S, 2, 2.4), matFrame));
    basePlate.position.set(0, L.swayY - 0.06 * S, 0.012 * S);
    animGroup.add(basePlate);

    for (const [idx, py] of [0.065 * S, -0.065 * S].entries()) {
        const pad = makeMesh(`dermal_comfort_pad_${idx + 1}`, makeRoundedBox(0.135 * S, 0.088 * S, 0.012 * S, 0.005 * S, 2, 2.4), matStrap);
        pad.position.set(0, L.swayY - 0.06 * S + py, 0.003 * S);
        animGroup.add(pad);
    }

    for (const [sxIdx, sx] of [-0.062 * S, 0.062 * S].entries()) {
        for (const [syIdx, sy] of [0.095 * S, -0.105 * S].entries()) {
            const jack = makeMesh(`dermal_neural_jack_${sxIdx}_${syIdx}`, new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.016 * S, 8), matMetal);
            jack.rotation.x = Math.PI * 0.5;
            jack.position.set(sx, L.swayY - 0.06 * S + sy, 0.002 * S);
            animGroup.add(jack);
        }
    }

    if (strapMode === 'worn') {
        const halfW = (clr.torsoHalfW || 0.16) * S;
        for (const [sIdx, sgn] of [-1, 1].entries()) {
            const side = sgn < 0 ? 'l' : 'r';
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * 0.068 * S, L.swayY + 0.045 * S, 0.018 * S],
                [sgn * 0.068 * S, L.swayY - 0.19 * S, 0.018 * S],
                { mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.009 * S, inBackMountSpace: true, zeroOrigin: false }
            );
            const strapMesh = makeMesh(`harness_shoulder_strap_${side}`, strapGeo, matStrap);
            animGroup.add(strapMesh);

            const buckle = makeMesh(`harness_clasp_${side}`, makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal);
            buckle.position.set(sgn * 0.072 * S, L.swayY + 0.035 * S, 0.024 * S);
            animGroup.add(buckle);

            const anchorTab = makeMesh(`harness_lower_tab_${sIdx + 1}`, makeRoundedBox(0.038 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal);
            anchorTab.position.set(sgn * 0.068 * S, L.swayY - 0.185 * S, 0.022 * S);
            animGroup.add(anchorTab);
        }
        const chestStrapGeo = makeTorsoConformedStrap(
            clr,
            [-halfW * 0.42, L.swayY - 0.02 * S, 0.018 * S],
            [halfW * 0.42, L.swayY - 0.16 * S, 0.018 * S],
            { mode: 'cross_chest', strapWidth: 0.030 * S, strapThick: 0.008 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        animGroup.add(makeMesh('harness_cross_strap', chestStrapGeo, matStrap));
    } else {
        for (const [cIdx, sgn] of [-1, 1].entries()) {
            const clip = makeMesh(`dermal_anchor_clip_${cIdx + 1}`, makeRoundedBox(0.028 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
            clip.position.set(sgn * 0.082 * S, L.swayY - 0.03 * S, 0.016 * S);
            animGroup.add(clip);
        }
    }

    // ---- 2. Main Articulated Spinal Assembly (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const hubBridge = makeMesh('thoracic_mount_bridge', makeRoundedBox(0.11 * S, 0.12 * S, 0.045 * S, 0.008 * S, 2, 2.4), matFrame);
    hubBridge.position.set(0, L.hubY, L.hubZ - 0.036 * S);
    packSwayPivot.add(hubBridge);

    // Upper Thoracic Neural Hub
    const thoracicHub = markNamedPart(makeMesh('thoracic_neural_hub', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.016 * S, 2, 2.5, 0.92), matArmor));
    thoracicHub.position.set(0, L.hubY, L.hubZ);
    packSwayPivot.add(thoracicHub);

    const screenBay = makeMesh('thoracic_telemetry_bay', makeRecessedPanel(0.118 * S, 0.088 * S, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
    screenBay.position.set(0, L.hubY - 0.006 * S, L.hubZ + L.hubD * 0.5 + 0.004 * S);
    packSwayPivot.add(screenBay);

    mountSurfaceDecal('decal_thoracic_telemetry', screenBay, matDecalTelemetry, [0.092 * S, 0.062 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0035, parent: packSwayPivot
    });

    for (const [bxIdx, bx] of [-0.072 * S, 0.072 * S].entries()) {
        for (const [byIdx, by] of [0.056 * S, -0.056 * S].entries()) {
            const bolt = makeMesh(`hub_hex_bolt_${bxIdx}_${byIdx}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6), matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(bx, L.hubY + by, L.hubZ + L.hubD * 0.5 + 0.002 * S);
            packSwayPivot.add(bolt);
        }
    }

    // ---- 3. S-Curved Spinal Column & Articulated Vertebrae ----
    const evalSpineZ = (u) => L.spineZ + Math.sin(u * Math.PI) * 0.028 * S - u * 0.012 * S;
    const spinePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const py = L.spineTopY + (L.spineBotY - L.spineTopY) * u;
        spinePts.push([0, py, evalSpineZ(u)]);
    }
    const spineCore = markNamedPart(makeMesh('spinal_conduit_core', makeTaperedTube(spinePts, [L.rSpine * 1.15, L.rSpine * 0.92], 14, 10), matFrame));
    packSwayPivot.add(spineCore);

    const glowingConduitPts = spinePts.map(([px, py, pz]) => [px, py, pz + 0.019 * S]);
    const neuralSpineTube = makeMesh('neural_axon_conduit', makeTaperedTube(glowingConduitPts, [0.009 * S, 0.007 * S], 14, 8), matCore, false);
    packSwayPivot.add(neuralSpineTube);

    const chevronPts = [
        [-0.062 * S, -0.010 * S],
        [0.0, 0.022 * S],
        [0.062 * S, -0.010 * S],
        [0.048 * S, -0.026 * S],
        [0.0, -0.002 * S],
        [-0.048 * S, -0.026 * S]
    ];
    const vertebraGeo = makeBeveledExtrude(chevronPts, 0.024 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 });

    const bellowProfile = [
        [0, -0.010 * S],
        [0.029 * S, -0.010 * S],
        [0.034 * S, 0],
        [0.029 * S, 0.010 * S],
        [0, 0.010 * S]
    ];
    const bellowGeo = makeLatheProfile(bellowProfile, 12);

    for (let i = 0; i < L.vertebraCount; i++) {
        const u = (i + 0.5) / L.vertebraCount;
        const vy = L.spineTopY - 0.055 * S + (L.spineBotY - L.spineTopY + 0.075 * S) * u;
        const vz = evalSpineZ(u);
        const widthScale = 1.08 - u * 0.28;

        const vPlate = makeMesh(`vertebra_plate_${i + 1}`, vertebraGeo, matArmor);
        vPlate.position.set(0, vy, vz + 0.026 * S);
        vPlate.scale.set(widthScale, 1.0, 1.0);
        packSwayPivot.add(vPlate);

        const finPin = makeMesh(`vertebra_spinous_fin_${i + 1}`, makeRoundedBox(0.016 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.4), matMetal);
        finPin.position.set(0, vy, vz + 0.046 * S);
        packSwayPivot.add(finPin);

        const nodeLed = makeMesh(`vertebra_synapse_led_${i + 1}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.2), matCore, false);
        nodeLed.position.set(0, vy, vz + 0.059 * S);
        packSwayPivot.add(nodeLed);

        if (i < L.vertebraCount - 1) {
            const uMid = (i + 1.0) / L.vertebraCount;
            const by = L.spineTopY - 0.055 * S + (L.spineBotY - L.spineTopY + 0.075 * S) * uMid;
            const bz = evalSpineZ(uMid);
            const bellow = makeMesh(`intervertebral_bellow_${i + 1}`, bellowGeo, matFrame);
            bellow.position.set(0, by, bz);
            packSwayPivot.add(bellow);
        }
    }

    // Twin lateral hydraulic spine stabilizers
    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const side = sgn < 0 ? 'l' : 'r';
        makeStrutBetween(
            `spinal_stabilizer_rod_${side}`,
            [sgn * 0.058 * S, L.hubY - 0.055 * S, L.hubZ + 0.005 * S],
            [sgn * 0.044 * S, L.lumbarY + 0.025 * S, L.spineZ + 0.005 * S],
            [0.0085 * S, 0.0075 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: packSwayPivot }
        );
        const collar = makeMesh(`stabilizer_collar_${sIdx + 1}`, new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.036 * S, 8), matFrame);
        collar.position.set(sgn * 0.051 * S, (L.hubY + L.lumbarY) * 0.5, L.spineZ + 0.008 * S);
        packSwayPivot.add(collar);
    }

    // ---- 4. Lower Lumbar Capacitor Tank & Circular Pressure Gauge ----
    const tankProfile = [
        [0, -0.052 * S],
        [L.rTank * 0.85, -0.052 * S],
        [L.rTank, -0.036 * S],
        [L.rTank, 0.036 * S],
        [L.rTank * 0.85, 0.052 * S],
        [0, 0.052 * S]
    ];
    const lumbarTank = markNamedPart(makeMesh('lumbar_capacitor_tank', makeLatheProfile(tankProfile, 16), matArmor));
    lumbarTank.rotation.z = Math.PI * 0.5;
    lumbarTank.position.set(0, L.lumbarY, L.spineZ + 0.018 * S);
    packSwayPivot.add(lumbarTank);

    const lumbarCradle = makeMesh('lumbar_tank_cradle', makeRoundedBox(0.118 * S, 0.052 * S, 0.064 * S, 0.010 * S, 2, 2.4), matFrame);
    lumbarCradle.position.set(0, L.lumbarY + 0.014 * S, L.spineZ + 0.006 * S);
    packSwayPivot.add(lumbarCradle);

    const gaugeCap = makeMesh('lumbar_gauge_bezel', new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.016 * S, 16), matMetal);
    gaugeCap.rotation.x = Math.PI * 0.5;
    gaugeCap.position.set(0, L.lumbarY, L.spineZ + 0.018 * S + L.rTank + 0.002 * S);
    packSwayPivot.add(gaugeCap);

    mountSurfaceDecal('decal_lumbar_pressure_gauge', gaugeCap, matDecalGauge, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0035, parent: packSwayPivot
    });

    const exhaustNozzle = makeMesh('lumbar_exhaust_vent', makeRoundedBox(0.058 * S, 0.024 * S, 0.038 * S, 0.006 * S, 2, 2.4), matFrame);
    exhaustNozzle.position.set(0, L.lumbarY - 0.044 * S, L.spineZ + 0.016 * S);
    packSwayPivot.add(exhaustNozzle);

    // ---- 5. Prismatic Deployable Overclock Core Cartridge (pouch_slide_pivot -> core_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.hubY + 0.035 * S, L.hubZ + 0.002 * S], {
        role: 'cartridge_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideMaxY] }, defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', [0, 0, 0], [0, openAmount * L.slideMaxY, 0]);

    const cartridgeTop = makeMesh('overclock_cartridge_cap', makeRoundedBox(0.088 * S, 0.024 * S, 0.052 * S, 0.007 * S, 2, 2.4), matMetal);
    cartridgeTop.position.set(0, 0.058 * S, 0);
    const cartridgeBot = makeMesh('overclock_cartridge_base', makeRoundedBox(0.084 * S, 0.022 * S, 0.048 * S, 0.006 * S, 2, 2.4), matFrame);
    cartridgeBot.position.set(0, -0.022 * S, 0);
    pouchSlideOffset.add(cartridgeTop, cartridgeBot);

    for (const [pIdx, px] of [-0.032 * S, 0.032 * S].entries()) {
        makeStrutBetween(`cartridge_cage_rail_${pIdx + 1}`, [px, -0.018 * S, 0], [px, 0.054 * S, 0], 0.0055 * S, matMetal, { embed: 0.006 * S, radialSeg: 6, parent: pouchSlideOffset });
    }

    const coreGlassShell = makeMesh('overclock_glass_chamber', new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.064 * S, 14), matGlass, false);
    coreGlassShell.position.set(0, 0.018 * S, 0);
    pouchSlideOffset.add(coreGlassShell);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pouchSlideOffset, [0, 0.018 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = makeMesh('synaptic_accelerator_core', makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), matCore, false);
    coreCrystal.scale.set(0.85, 1.45, 0.85);
    corePivot.add(coreCrystal);

    // ---- 6. Hinged Cervical Radiator Cowl (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidY, L.lidZ], {
        role: 'vent_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-openAmount * 0.95, 0, 0]);

    const cowlHood = makeMesh('cervical_radiator_cowl', makeRoundedBox(0.145 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.5, 0.88), matArmor);
    cowlHood.position.set(0, 0.010 * S, 0.032 * S);
    const cowlHinge = makeMesh('cervical_cowl_hinge', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.11 * S, 8), matMetal);
    cowlHinge.rotation.z = Math.PI * 0.5;
    const cowlLouver = makeMesh('cervical_exhaust_louver', makeRoundedBox(0.096 * S, 0.012 * S, 0.042 * S, 0.003 * S, 1, 2.2), matFrame);
    cowlLouver.position.set(0, 0.022 * S, 0.034 * S);
    flapLidOffset.add(cowlHood, cowlHinge, cowlLouver);

    // ---- 7. Optional Articulated Lateral Cooling Fins (hasHeatSinks) ----
    if (hasHeatSinks) {
        const finBladePts = [
            [0, -0.055 * S],
            [0.088 * S, -0.028 * S],
            [0.096 * S, 0.042 * S],
            [0.022 * S, 0.062 * S],
            [0, 0.046 * S]
        ];
        const finBladeGeo = makeBeveledExtrude(finBladePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });

        for (const sgn of [-1, 1]) {
            const side = sgn < 0 ? 'l' : 'r';
            const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, packSwayPivot, [sgn * L.finX, L.finY, L.finZ], {
                role: 'cooling_fin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: sgn < 0 ? [0, 52] : [-52, 0] }, defaultOpenRatio: openAmount
            }));
            const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, [0, sgn < 0 ? openAmount * 0.72 : -openAmount * 0.72, 0]);

            const knuckle = makeMesh(`fin_hinge_knuckle_${side}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.092 * S, 10), matMetal);
            finOffset.add(knuckle);

            for (let k = 0; k < 3; k++) {
                const blade = makeMesh(`cooling_fin_blade_${side}_${k + 1}`, finBladeGeo, k === 1 ? matMetal : matArmor);
                blade.position.set(0, (k - 1) * 0.022 * S, (k - 1) * 0.016 * S);
                if (sgn < 0) blade.rotation.y = Math.PI;
                finOffset.add(blade);
            }

            const ventGlow = makeMesh(`cooling_fin_glow_${side}`, makeRoundedBox(0.052 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2), matCore, false);
            ventGlow.position.set(sgn * 0.044 * S, 0.010 * S, 0.014 * S);
            finOffset.add(ventGlow);
        }
    }

    // ---- 8. Hero Asymmetry: Right-Side Stim Vial & Coiled Neural Tether / Left-Side Telemetry Antenna ----
    const stimGroup = makeGroup('asym_stim_vial_unit');
    stimGroup.position.set(0.088 * S, L.lumbarY + 0.055 * S, L.spineZ + 0.018 * S);
    const stimClamp = makeMesh('stim_vial_clamp', makeRoundedBox(0.036 * S, 0.018 * S, 0.032 * S, 0.004 * S, 2, 2.4), matMetal);
    stimClamp.position.set(-0.012 * S, 0, 0);
    const stimGlass = makeMesh('stim_vial_glass', new THREE.CylinderGeometry(L.rVial, L.rVial, 0.072 * S, 12), matGlass, false);
    const stimLiquid = makeMesh('stim_vial_fluid', new THREE.CylinderGeometry(L.rVial * 0.76, L.rVial * 0.76, 0.054 * S, 10), matStim, false);
    const stimCapTop = makeMesh('stim_vial_cap_top', new THREE.CylinderGeometry(L.rVial * 1.08, L.rVial * 1.08, 0.012 * S, 10), matMetal);
    stimCapTop.position.set(0, 0.038 * S, 0);
    const stimCapBot = makeMesh('stim_vial_cap_bot', new THREE.CylinderGeometry(L.rVial * 1.08, L.rVial * 1.08, 0.012 * S, 10), matMetal);
    stimCapBot.position.set(0, -0.038 * S, 0);
    stimGroup.add(stimClamp, stimGlass, stimLiquid, stimCapTop, stimCapBot);
    packSwayPivot.add(stimGroup);

    const tetherCablePts = [
        [0.078 * S, L.hubY - 0.045 * S, L.hubZ + 0.012 * S],
        [0.105 * S, (L.hubY + L.lumbarY) * 0.45, L.spineZ + 0.042 * S],
        [0.088 * S, L.lumbarY + 0.092 * S, L.spineZ + 0.022 * S]
    ];
    packSwayPivot.add(makeMesh('asym_neural_tether_cable', makeTaperedTube(tetherCablePts, [L.rCable, L.rCable * 0.85], 12, 8), matFrame));

    const antennaBase = makeMesh('asym_telemetry_pod', makeRoundedBox(0.026 * S, 0.038 * S, 0.026 * S, 0.006 * S, 2, 2.4), matFrame);
    antennaBase.position.set(-0.088 * S, L.hubY + 0.052 * S, L.hubZ + 0.006 * S);
    const antennaMast = makeMesh('asym_telemetry_antenna', makeTaperedTube([[0, 0, 0], [-0.014 * S, 0.105 * S, 0.008 * S]], [0.006 * S, 0.0025 * S], 8, 6), matMetal);
    antennaMast.position.set(-0.088 * S, L.hubY + 0.068 * S, L.hubZ + 0.006 * S);
    const antennaTip = makeMesh('asym_antenna_beacon', new THREE.SphereGeometry(0.0065 * S, 8, 8), matCore, false);
    antennaTip.position.set(-0.102 * S, L.hubY + 0.173 * S, L.hubZ + 0.014 * S);
    packSwayPivot.add(antennaBase, antennaMast, antennaTip);

    // ---- 9. Sockets & Analytical Physics Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('thruster_fx_1', packSwayPivot, [0, L.lumbarY - 0.056 * S, L.spineZ + 0.018 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', pouchSlideOffset, [0, 0.072 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_thoracic_hub', type: 'box', parentNode: packSwayPivot,
        center: [0, L.hubY, L.hubZ],
        halfExtents: [hasHeatSinks ? 0.175 * S : 0.105 * S, 0.095 * S, 0.052 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_spinal_column', type: 'box', parentNode: packSwayPivot,
        center: [0, (L.spineTopY + L.lumbarY) * 0.5, L.spineZ + 0.022 * S],
        halfExtents: [0.085 * S, L.spineLen * 0.55, 0.052 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_overclock_cartridge', type: 'box', parentNode: pouchSlideOffset,
        center: [0, 0.02 * S, 0],
        halfExtents: [0.048 * S, 0.048 * S, 0.030 * S],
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