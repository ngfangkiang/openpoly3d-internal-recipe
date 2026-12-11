// Asset: tactical_chest_rig | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack/load-bearing chest rig) | Rig: hinge_mechanism
// Host-envelope-aware tactical chest rig with MOLLE pouches, hinged admin flap, sliding GPS tray & conformed straps

export const meta = {
    id: 'tactical_chest_rig',
    name: 'Tactical Chest Rig',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'sliding_comms_tray'],
    sceneTags: ['tactical', 'chest_rig', 'wearable', 'military', 'scifi_trooper', 'loadout'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_coyote', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        pouchLoadout: { type: 'select', group: 'structure', default: 'full_tac', options: ['recon_light', 'full_tac', 'breacher_heavy'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Full Tactical',
            values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 2, pouchLoadout: 'full_tac', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Compact Tucked',
            values: { colorway: 'desert_coyote', strapMode: 'tucked', pauldronsTier: 1, pouchLoadout: 'recon_light', openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Breacher Open',
            values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 3, pouchLoadout: 'breacher_heavy', openAmount: 0.5, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Deployed',
            values: { colorway: 'night_ops', strapMode: 'worn', pauldronsTier: 2, pouchLoadout: 'breacher_heavy', openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Scout Light',
            values: { colorway: 'desert_coyote', strapMode: 'worn', pauldronsTier: 1, pouchLoadout: 'recon_light', openAmount: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ballistic_helmet', 'nvg_flip_goggles', 'molle_assault_pack', 'tactical_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_coyote', 'night_ops'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const pouchLoadout = pick(options.pouchLoadout, ['recon_light', 'full_tac', 'breacher_heavy'], 'full_tac');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, pouchLoadout, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            cordura: '#4A5D46',
            webbing: '#30392E',
            hardware: '#3A414A',
            brass: '#D4A24C',
            accent: '#C93B4B',
            mag: '#454C56',
            glow: '#00E5FF',
            patchBg: '#2C362B',
            patchText: '#E9DFC8'
        },
        desert_coyote: {
            cordura: '#B89A6C',
            webbing: '#6E563B',
            hardware: '#464D56',
            brass: '#D4A24C',
            accent: '#D66B2F',
            mag: '#50473C',
            glow: '#FF9E2C',
            patchBg: '#5A452E',
            patchText: '#FFF6E5'
        },
        night_ops: {
            cordura: '#2F3540',
            webbing: '#1F242C',
            hardware: '#6B7785',
            brass: '#B8C4D0',
            accent: '#2F6FD6',
            mag: '#272C35',
            glow: '#FF3B6B',
            patchBg: '#1B2028',
            patchText: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const hasWingPouches = pouchLoadout === 'full_tac' || pouchLoadout === 'breacher_heavy';
    const hasDangler = pouchLoadout === 'breacher_heavy';

    const L = strictLayout({
        S,
        rigW: (hasWingPouches ? 0.36 : 0.30) * S,
        coreW: 0.28 * S,
        rigH: 0.28 * S,
        rigD: 0.052 * S,
        mountPadZ: Math.max(0.014 * S, (clr.mountZ || 0.012) * S),
        torsoHalfW: (clr.torsoHalfW || 0.21) * S,
        torsoDepth: (clr.torsoDepth || 0.14) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.22) * S,
        pouchW: 0.076 * S,
        pouchH: 0.132 * S,
        pouchD: 0.044 * S,
        adminW: 0.186 * S,
        adminH: 0.098 * S,
        adminD: 0.042 * S,
        wingW: 0.088 * S,
        wingH: 0.165 * S,
        wingD: 0.052 * S,
        danglerW: 0.21 * S,
        danglerH: 0.088 * S,
        danglerD: 0.050 * S,
        rAnt: 0.0055 * S,
        rKnob: 0.0085 * S,
        rGlow: 0.0082 * S,
        rShell: 0.0095 * S,
        rRing: 0.014 * S,
        slideMaxY: 0.105 * S
    });

    const matCordura = makeMat('mat_cordura', 'primary_surface', {
        color: pal.cordura,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'cloth_fold',
        weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing', 'secondary_trim', {
        color: pal.webbing,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather',
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_accent_cloth', 'cloth_accent', {
        color: pal.accent,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMag = makeMat('mat_mag_polymer', 'secondary_trim', {
        color: pal.mag,
        roughness: 0.54,
        metalness: 0.14,
        microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_optics_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_tac_emissive', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.26,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_morale_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.24);
        ctx.lineTo(w * 0.26, h * 0.24);
        ctx.lineTo(w * 0.22, h * 0.76);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.patchText;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPS-04', w * 0.58, h * 0.42, w * 0.56);
        ctx.font = 'bold 34px monospace';
        ctx.fillStyle = pal.brass;
        ctx.fillText('A+  NKDA', w * 0.58, h * 0.68, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.80, metalness: 0.02, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_tac_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4C5E';
        ctx.lineWidth = 4;
        for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo((w / 4) * i, 12);
            ctx.lineTo((w / 4) * i, h - 12);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.glow;
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('148.25', w * 0.54, h * 0.38, w * 0.40);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('LINK OK', w * 0.54, h * 0.66, w * 0.40);
    }, {
        width: 256,
        height: 160,
        roughness: 0.16,
        metalness: 0.08,
        transparent: false,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_cordura) matByName.mat_cordura.color.set(p.cordura);
        if (matByName.mat_webbing) matByName.mat_webbing.color.set(p.webbing);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_accent_cloth) matByName.mat_accent_cloth.color.set(p.accent);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.mag);
        if (matByName.mat_tac_emissive) {
            matByName.mat_tac_emissive.color.set(p.glow);
            setDayEmissive(matByName.mat_tac_emissive, p.glow, 0.26);
            setNightEmissive(matByName.mat_tac_emissive, p.glow, 1.55);
        }
        if (matByName.mat_tac_screen) {
            setDayEmissive(matByName.mat_tac_screen, p.glow, 0.22);
            setNightEmissive(matByName.mat_tac_screen, p.glow, 1.1);
        }
    });

    // ---- 1. Back-Mount Anchor Hardware & Conformed Harness Straps (on animGroup) ----
    const anchorBar = markNamedPart(makeMesh(
        'harness_anchor_bar',
        makeRoundedBox(L.coreW * 0.88, 0.040 * S, 0.022 * S, 0.008 * S, 2, 2.4),
        matWebbing
    ));
    anchorBar.position.set(0, L.rigH * 0.42, L.mountPadZ);
    animGroup.add(anchorBar);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const topBuckle = makeMesh(
            `swiftclip_top_${tag}`,
            makeRoundedBox(0.044 * S, 0.052 * S, 0.024 * S, 0.007 * S, 2, 2.4),
            matHardware
        );
        topBuckle.position.set(sgn * L.coreW * 0.34, L.rigH * 0.46, L.mountPadZ + 0.012 * S);
        animGroup.add(topBuckle);

        const releaseTab = makeMesh(
            `swiftclip_tab_${tag}`,
            makeRoundedBox(0.050 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matBrass
        );
        releaseTab.position.set(sgn * L.coreW * 0.34, L.rigH * 0.46, L.mountPadZ + 0.016 * S);
        animGroup.add(releaseTab);

        const sideBuckle = makeMesh(
            `side_buckle_${tag}`,
            makeRoundedBox(0.032 * S, 0.040 * S, 0.022 * S, 0.006 * S, 2, 2.4),
            matHardware
        );
        sideBuckle.position.set(sgn * (L.coreW * 0.48), -L.rigH * 0.14, L.mountPadZ + 0.010 * S);
        animGroup.add(sideBuckle);
    }

    if (strapMode === 'worn') {
        const strapEnv = {
            torsoHalfW: L.torsoHalfW,
            torsoDepth: L.torsoDepth,
            shoulderBridgeY: L.shoulderBridgeY,
            strapClearance: (clr.strapClearance || 0.014) * S,
            mountZ: L.mountPadZ
        };
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const shStart = [sgn * L.coreW * 0.34, L.rigH * 0.46, L.mountPadZ + 0.008 * S];
            const shEnd = [sgn * L.coreW * 0.36, -L.rigH * 0.26, L.mountPadZ + 0.006 * S];
            const shStrapGeo = makeTorsoConformedStrap(strapEnv, shStart, shEnd, {
                mode: 'over_shoulder',
                strapWidth: 0.044 * S,
                strapThick: 0.012 * S,
                zeroOrigin: false
            });
            const shStrap = markNamedPart(makeMesh(`shoulder_strap_${tag}`, shStrapGeo, matCordura));
            animGroup.add(shStrap);

            const dRing = makeMesh(
                `shoulder_dring_${tag}`,
                new THREE.TorusGeometry(L.rRing, 0.0038 * S, 8, 16),
                matBrass
            );
            dRing.position.set(sgn * L.coreW * 0.34, L.rigH * 0.62, L.mountPadZ + 0.026 * S);
            dRing.rotation.x = 0.22;
            animGroup.add(dRing);
        }

        const waistStart = [-L.coreW * 0.46, -L.rigH * 0.16, L.mountPadZ + 0.008 * S];
        const waistEnd = [L.coreW * 0.46, -L.rigH * 0.16, L.mountPadZ + 0.008 * S];
        const waistGeo = makeTorsoConformedStrap(strapEnv, waistStart, waistEnd, {
            mode: 'cross_chest',
            strapWidth: 0.036 * S,
            strapThick: 0.010 * S,
            zeroOrigin: false
        });
        const waistStrap = markNamedPart(makeMesh('waist_stabilizer_strap', waistGeo, matWebbing));
        animGroup.add(waistStrap);
    } else {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeRoundedBox(0.046 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.4),
                matWebbing
            );
            tuckedLoop.position.set(sgn * L.coreW * 0.34, L.rigH * 0.44, L.mountPadZ + 0.004 * S);
            animGroup.add(tuckedLoop);
        }
    }

    // ---- 2. Main Rig Sway Pivot (parented under animGroup, strict -4 deg negative X cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.rigH * 0.42, L.mountPadZ + 0.012 * S], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const rigCenterY = -L.rigH * 0.42;
    const placardZ = L.rigD * 0.5 + 0.006 * S;

    // Primary Chassis Placard + Breathable Rear Padding
    const placard = markNamedPart(makeMesh(
        'chest_rig_placard',
        makeRoundedBox(L.coreW, L.rigH, L.rigD, 0.016 * S, 2, 2.45, 0.94),
        matCordura
    ));
    placard.position.set(0, rigCenterY, placardZ);
    packSwayPivot.add(placard);

    const rearPad = makeMesh(
        'rear_mesh_backer',
        makeRoundedBox(L.coreW * 0.90, L.rigH * 0.88, 0.016 * S, 0.006 * S, 2, 2.4),
        matWebbing
    );
    rearPad.position.set(0, rigCenterY, placardZ - L.rigD * 0.5 - 0.002 * S);
    packSwayPivot.add(rearPad);

    // Padded rear lumbar ribs for back_34 visual depth
    for (let i = 0; i < 3; i++) {
        const yRib = rigCenterY - L.rigH * 0.28 + i * (L.rigH * 0.28);
        const rib = makeMesh(
            `rear_vent_pad_${i + 1}`,
            makeRoundedBox(L.coreW * 0.76, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.5),
            matCordura
        );
        rib.position.set(0, yRib, placardZ - L.rigD * 0.5 - 0.008 * S);
        packSwayPivot.add(rib);
    }

    // Horizontal PALS / MOLLE Webbing Rails on front face (stepped proud >= 0.007 * S)
    const frontFaceZ = placardZ + L.rigD * 0.5;
    for (let row = 0; row < 4; row++) {
        const railY = rigCenterY - L.rigH * 0.34 + row * (L.rigH * 0.22);
        const molleRail = makeMesh(
            `molle_rail_${row + 1}`,
            makeRoundedBox(L.coreW * 0.92, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        molleRail.position.set(0, railY, frontFaceZ + 0.004 * S);
        packSwayPivot.add(molleRail);
    }

    // ---- 3. Triple Front Magazine Pouches + Quick-Draw Polymer Mags + Bungee Pulls ----
    const magBaseY = rigCenterY - L.rigH * 0.16;
    const magZ = frontFaceZ + L.pouchD * 0.5 + 0.006 * S;
    const magSpacing = L.pouchW + 0.012 * S;

    for (let i = 0; i < 3; i++) {
        const mx = (i - 1) * magSpacing;
        const magTilt = (rand() - 0.5) * 0.05;

        const pouchBody = markNamedPart(makeMesh(
            `mag_pouch_${i + 1}`,
            makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, 2, 2.4),
            matCordura
        ));
        pouchBody.position.set(mx, magBaseY, magZ);
        packSwayPivot.add(pouchBody);

        const pouchStrap = makeMesh(
            `mag_pouch_molle_${i + 1}`,
            makeRoundedBox(L.pouchW * 1.04, 0.022 * S, L.pouchD * 0.65, 0.005 * S, 2, 2.3),
            matWebbing
        );
        pouchStrap.position.set(mx, magBaseY - 0.012 * S, magZ + L.pouchD * 0.22);
        packSwayPivot.add(pouchStrap);

        // Polymer Rifle Magazine protruding from top of pouch
        const magInsert = makeMesh(
            `rifle_mag_${i + 1}`,
            makeRoundedBox(L.pouchW * 0.72, L.pouchH * 0.55, L.pouchD * 0.56, 0.006 * S, 2, 2.3),
            matMag
        );
        magInsert.position.set(mx, magBaseY + L.pouchH * 0.44, magZ - 0.002 * S);
        magInsert.rotation.z = magTilt;
        magInsert.rotation.x = 0.08;
        packSwayPivot.add(magInsert);

        // Bungee retention cord over magazine top + crimson/accent pull tab
        const cordGeo = makeTaperedTube([
            [mx - L.pouchW * 0.22, magBaseY + L.pouchH * 0.36, magZ + L.pouchD * 0.42],
            [mx, magBaseY + L.pouchH * 0.74, magZ + 0.002 * S],
            [mx + L.pouchW * 0.22, magBaseY + L.pouchH * 0.36, magZ - L.pouchD * 0.28]
        ], 0.0036 * S, 10, 6);
        packSwayPivot.add(makeMesh(`mag_bungee_${i + 1}`, cordGeo, matWebbing));

        const pullTab = makeMesh(
            `mag_pull_tab_${i + 1}`,
            makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            i === 1 ? matAccent : matWebbing
        );
        pullTab.position.set(mx, magBaseY + L.pouchH * 0.74, magZ + 0.008 * S);
        packSwayPivot.add(pullTab);

        // Brass drainage grommet on pouch bottom
        const grommet = makeMesh(
            `mag_grommet_${i + 1}`,
            makeLatheProfile([
                [0, -0.004 * S],
                [0.0075 * S, -0.004 * S],
                [0.0085 * S, 0.002 * S],
                [0, 0.002 * S]
            ], 10),
            matBrass
        );
        grommet.position.set(mx, magBaseY - L.pouchH * 0.5, magZ);
        packSwayPivot.add(grommet);
    }

    // ---- 4. Upper Recessed Admin Pocket + Hinged Flap Lid (flap_lid_pivot) ----
    const adminY = rigCenterY + L.rigH * 0.30;
    const adminZ = frontFaceZ + L.adminD * 0.5 + 0.008 * S;

    const adminBay = markNamedPart(makeMesh(
        'admin_pocket_bay',
        makeRecessedPanel(L.adminW, L.adminH, L.adminD, 0.014 * S, 0.024 * S, 0.006 * S, { face: '+z' }),
        matCordura
    ));
    adminBay.position.set(0, adminY, adminZ);
    packSwayPivot.add(adminBay);

    // Interior folded tactical field map inside recessed pocket (visible when lid opens)
    const fieldMap = makeMesh(
        'admin_field_map',
        makeRoundedBox(L.adminW * 0.72, L.adminH * 0.62, 0.010 * S, 0.003 * S, 2, 2.2),
        matMag
    );
    fieldMap.position.set(-0.012 * S, adminY - 0.004 * S, adminZ - 0.004 * S);
    packSwayPivot.add(fieldMap);

    const flapHingeY = adminY + L.adminH * 0.46;
    const flapHingeZ = adminZ + L.adminD * 0.48;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'pouch_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: 0
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * 1.48, 0, 0]
    });

    const flapMesh = markNamedPart(makeMesh(
        'admin_flap_lid',
        makeRoundedBox(L.adminW * 0.96, L.adminH * 0.92, 0.016 * S, 0.006 * S, 2, 2.4),
        matCordura
    ));
    flapMesh.position.set(0, -L.adminH * 0.44, 0.008 * S);
    flapLidOffset.add(flapMesh);

    const flapPull = makeMesh(
        'admin_flap_pull',
        makeRoundedBox(0.036 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.3),
        matAccent
    );
    flapPull.position.set(0, -L.adminH * 0.92, 0.010 * S);
    flapLidOffset.add(flapPull);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const rivet = makeMesh(
            `admin_flap_rivet_${idx + 1}`,
            makeLatheProfile([
                [0, -0.004 * S],
                [0.007 * S, -0.004 * S],
                [0.007 * S, 0.004 * S],
                [0, 0.005 * S]
            ], 10),
            matBrass
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sgn * L.adminW * 0.38, -L.adminH * 0.74, 0.016 * S);
        flapLidOffset.add(rivet);
    }

    // 512px Velcro Morale Patch mounted cleanly on outer +Z face of flap
    mountSurfaceDecal('morale_patch_decal', flapMesh, matPatchDecal, [L.adminW * 0.68, L.adminH * 0.56], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: flapLidOffset
    });

    // ---- 5. Prismatic Sliding Tactical GPS / Comms Tray (pouch_slide_pivot) ----
    const slideBaseY = adminY + L.adminH * 0.16;
    const slideBaseZ = placardZ + 0.006 * S;
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, slideBaseY, slideBaseZ], {
        role: 'comms_tray_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.slideMaxY] },
        defaultOpenRatio: 0
    }));

    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        pos: [0, openAmount * (L.slideMaxY * 0.92), 0]
    });

    const gpsBody = markNamedPart(makeMesh(
        'tac_gps_transponder',
        makeRoundedBox(0.118 * S, 0.082 * S, 0.022 * S, 0.007 * S, 2, 2.4),
        matHardware
    ));
    gpsBody.position.set(0, 0.028 * S, 0);
    pouchSlideOffset.add(gpsBody);

    const gpsBezel = makeMesh(
        'tac_gps_bezel',
        makeRecessedPanel(0.096 * S, 0.058 * S, 0.012 * S, 0.008 * S, 0.006 * S, 0.003 * S, { face: '+z' }),
        matWebbing
    );
    gpsBezel.position.set(0, 0.028 * S, 0.012 * S);
    pouchSlideOffset.add(gpsBezel);

    mountSurfaceDecal('tac_gps_screen', gpsBezel, matScreenDecal, [0.074 * S, 0.040 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.006 * S,
        surfaceOffset: 0.003,
        parent: pouchSlideOffset
    });

    const gpsLed = makeMesh(
        'tac_gps_led',
        makeRoundedBox(0.018 * S, 0.007 * S, 0.006 * S, 0.002 * S, 2, 2.2),
        matEmissive
    );
    gpsLed.position.set(0.036 * S, 0.062 * S, 0.011 * S);
    pouchSlideOffset.add(gpsLed);

    // ---- 6. Asymmetric Wing Pouches: Right PRC Radio (+X) & Left IFAK + Chem-Light (-X) ----
    if (hasWingPouches) {
        const wingX = L.coreW * 0.5 + L.wingW * 0.44;
        const wingY = rigCenterY - 0.010 * S;
        const wingZ = placardZ + 0.018 * S;

        // Right Wing (+X): Tactical PRC Radio Pouch + Radio + Whip Antenna + Rotary Knobs
        const radioPouch = markNamedPart(makeMesh(
            'wing_radio_pouch',
            makeRoundedBox(L.wingW, L.wingH * 0.84, L.wingD, 0.012 * S, 2, 2.4),
            matCordura
        ));
        radioPouch.position.set(wingX, wingY - 0.012 * S, wingZ);
        packSwayPivot.add(radioPouch);

        const radioUnit = markNamedPart(makeMesh(
            'prc_radio_body',
            makeRoundedBox(L.wingW * 0.74, L.wingH * 0.96, L.wingD * 0.68, 0.008 * S, 2, 2.3),
            matHardware
        ));
        radioUnit.position.set(wingX, wingY + 0.026 * S, wingZ);
        packSwayPivot.add(radioUnit);

        const whipAntGeo = makeTaperedTube([
            [wingX + L.wingW * 0.20, wingY + L.wingH * 0.72, wingZ],
            [wingX + L.wingW * 0.24, wingY + L.wingH * 1.38, wingZ - 0.012 * S],
            [wingX + L.wingW * 0.28, wingY + L.wingH * 1.92, wingZ - 0.024 * S]
        ], [L.rAnt * 1.4, L.rAnt * 0.95, L.rAnt * 0.55], 12, 8);
        packSwayPivot.add(markNamedPart(makeMesh('radio_whip_antenna', whipAntGeo, matWebbing)));

        const radioKnob = makeMesh(
            'radio_channel_knob',
            makeLatheProfile([
                [0, 0],
                [L.rKnob, 0],
                [L.rKnob * 0.92, 0.018 * S],
                [0, 0.020 * S]
            ], 12),
            matBrass
        );
        radioKnob.position.set(wingX - L.wingW * 0.14, wingY + L.wingH * 0.72, wingZ);
        packSwayPivot.add(radioKnob);

        const radioLed = makeMesh(
            'radio_tx_led',
            makeRoundedBox(0.012 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matEmissive
        );
        radioLed.position.set(wingX - L.wingW * 0.14, wingY + L.wingH * 0.56, wingZ + L.wingD * 0.35);
        packSwayPivot.add(radioLed);

        const radioLens = makeMesh(
            'radio_status_lens',
            makeRoundedBox(L.wingW * 0.44, 0.024 * S, 0.006 * S, 0.002 * S, 2, 2.2),
            matGlass,
            false
        );
        radioLens.position.set(wingX, wingY + L.wingH * 0.42, wingZ + L.wingD * 0.36);
        packSwayPivot.add(radioLens);

        // Left Wing (-X): IFAK Medical / Utility Pouch + Crimson Cross + Chem-Light Glowstick
        const ifakPouch = markNamedPart(makeMesh(
            'wing_ifak_pouch',
            makeRoundedBox(L.wingW * 1.04, L.wingH * 0.90, L.wingD * 1.06, 0.014 * S, 2, 2.45),
            matCordura
        ));
        ifakPouch.position.set(-wingX, wingY, wingZ);
        packSwayPivot.add(ifakPouch);

        const crossH = makeMesh(
            'ifak_cross_h',
            makeRoundedBox(0.036 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matAccent
        );
        crossH.position.set(-wingX, wingY + 0.014 * S, wingZ + L.wingD * 0.53 + 0.003 * S);
        const crossV = makeMesh(
            'ifak_cross_v',
            makeRoundedBox(0.012 * S, 0.036 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matAccent
        );
        crossV.position.set(-wingX, wingY + 0.014 * S, wingZ + L.wingD * 0.53 + 0.004 * S);
        packSwayPivot.add(crossH, crossV);

        const glowStick = markNamedPart(makeMesh(
            'chemlight_glowstick',
            makeLatheProfile([
                [0, -0.052 * S],
                [L.rGlow, -0.048 * S],
                [L.rGlow, 0.044 * S],
                [L.rGlow * 0.72, 0.052 * S],
                [0, 0.054 * S]
            ], 12),
            matEmissive
        ));
        glowStick.position.set(-wingX - L.wingW * 0.48, wingY + 0.010 * S, wingZ + 0.012 * S);
        glowStick.rotation.z = 0.08;
        packSwayPivot.add(glowStick);

        const glowClip = makeMesh(
            'chemlight_clip_band',
            makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        glowClip.position.set(-wingX - L.wingW * 0.46, wingY + 0.010 * S, wingZ + 0.010 * S);
        packSwayPivot.add(glowClip);

        // Structural side-wing bridge struts into main placard (zero floating gaps)
        for (const [idx, sgn] of [-1, 1].entries()) {
            const strut = makeStrutBetween(
                `wing_bridge_strut_${idx + 1}`,
                [sgn * (L.coreW * 0.44), wingY, placardZ],
                [sgn * wingX, wingY, wingZ - 0.010 * S],
                0.012 * S,
                matWebbing,
                { embed: 0.014 * S, parent: packSwayPivot }
            );
            void strut;
        }
    }

    // ---- 7. Breacher Lower Dangler Utility Pouch + 4 Breacher Shells (breacher_heavy only) ----
    if (hasDangler) {
        const danglerY = rigCenterY - L.rigH * 0.5 - L.danglerH * 0.44;
        const danglerZ = placardZ + 0.012 * S;
        const danglerMesh = markNamedPart(makeMesh(
            'breacher_dangler_pouch',
            makeRoundedBox(L.danglerW, L.danglerH, L.danglerD, 0.016 * S, 2, 2.5),
            matCordura
        ));
        danglerMesh.position.set(0, danglerY, danglerZ);
        packSwayPivot.add(danglerMesh);

        const shellStrip = makeMesh(
            'breacher_shell_strip',
            makeRoundedBox(L.danglerW * 0.78, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        shellStrip.position.set(0, danglerY, danglerZ + L.danglerD * 0.5 + 0.004 * S);
        packSwayPivot.add(shellStrip);

        for (let k = 0; k < 4; k++) {
            const sx = (k - 1.5) * (0.036 * S);
            const shellHull = makeMesh(
                `breacher_shell_${k + 1}`,
                makeLatheProfile([
                    [0, -0.024 * S],
                    [L.rShell, -0.024 * S],
                    [L.rShell, 0.014 * S],
                    [0, 0.016 * S]
                ], 10),
                matAccent
            );
            shellHull.position.set(sx, danglerY + 0.004 * S, danglerZ + L.danglerD * 0.5 + 0.010 * S);
            const shellBase = makeMesh(
                `breacher_shell_brass_${k + 1}`,
                makeLatheProfile([
                    [0, -0.012 * S],
                    [L.rShell * 1.08, -0.012 * S],
                    [L.rShell * 1.08, 0.004 * S],
                    [0, 0.004 * S]
                ], 10),
                matBrass
            );
            shellBase.position.set(sx, danglerY - 0.016 * S, danglerZ + L.danglerD * 0.5 + 0.010 * S);
            packSwayPivot.add(shellHull, shellBase);
        }
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, adminY, adminZ + 0.006 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('top_stack', flapLidOffset, [0, -L.adminH * 0.44, 0.020 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('belt_pouch_l', packSwayPivot, [-L.rigW * 0.5, rigCenterY - 0.02 * S, placardZ + 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(packSwayPivot, {
        name: 'col_rig_chassis',
        type: 'box',
        parentNode: packSwayPivot,
        pad: 0.008 * S,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_rig_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rigH * 0.30, L.mountPadZ + 0.01 * S],
        halfExtents: [L.coreW * 0.46, 0.08 * S, 0.028 * S],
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