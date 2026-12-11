// Asset: tactical_elbow_pads | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | RigClass: hinge_mechanism | Pivot: attach-point
// Pair of articulated tactical elbow pads with TPU ballistic domes, flex wings, and cam buckles.

export const meta = {
    id: 'tactical_elbow_pads',
    name: 'Tactical Elbow Pads',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_limb', 'articulated_armor', 'quick_release_straps'],
    sceneTags: ['tactical', 'elbow_pads', 'armor', 'wearable', 'military', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'urban_stealth', 'desert_tan', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        armorTier: { type: 'select', group: 'structure', default: 'heavy', options: ['light', 'standard', 'heavy'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Heavy Worn', values: { colorway: 'ranger_olive', fitClearance: 1.0, armorTier: 'heavy', strapMode: 'worn', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Light Tucked', values: { colorway: 'urban_stealth', fitClearance: 0.9, armorTier: 'light', strapMode: 'tucked', openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Heavy Armored', values: { colorway: 'desert_tan', fitClearance: 1.2, armorTier: 'heavy', strapMode: 'worn', openAmount: 0.2, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops IFF', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, armorTier: 'heavy', strapMode: 'worn', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flexed Quick-Release', values: { colorway: 'desert_tan', fitClearance: 1.0, armorTier: 'standard', strapMode: 'worn', openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_knee_pads', 'combat_plate_carrier', 'tactical_helmet_nvg', 'armored_combat_gloves'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'urban_stealth', 'desert_tan', 'cyber_cobalt'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const armorTier = pick(options.armorTier, ['light', 'standard', 'heavy'], 'heavy');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, armorTier, strapMode, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#4C5B44', shell: '#2E352D', tread: '#232824', strap: '#3A4236', metal: '#B8C4D0', liner: '#262B2E', glow: '#FF9E2C', badge: '#E2C285' },
        urban_stealth: { cordura: '#3A414A', shell: '#242930', tread: '#1B1F24', strap: '#2E333B', metal: '#8E99A6', liner: '#1F2329', glow: '#00E5FF', badge: '#B8C4D0' },
        desert_tan: { cordura: '#B59B72', shell: '#6E5A3E', tread: '#4A3D2B', strap: '#8C7553', metal: '#D4A24C', liner: '#3B332A', glow: '#FF9E2C', badge: '#FFF6E5' },
        cyber_cobalt: { cordura: '#2F4D7A', shell: '#1F2D42', tread: '#1A2230', strap: '#263854', metal: '#B8C4D0', liner: '#1B222C', glow: '#00E5FF', badge: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const tierNum = armorTier === 'heavy' ? 3 : (armorTier === 'standard' ? 2 : 1);
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: tierNum });
    const fitMul = clamp(fitClearance * (clr.strapClearance ? 1.0 : 1.0), 0.9, 1.25, 1.0);

    const L = strictLayout({
        S,
        pairHalfX: 0.115 * S * (0.94 + 0.06 * fitMul),
        padW: 0.132 * S * (0.95 + 0.05 * fitMul),
        padH: 0.176 * S,
        cushionT: 0.022 * S,
        linerT: 0.014 * S,
        capW: 0.104 * S,
        capH: 0.118 * S,
        capT: 0.020 * S,
        wingH: 0.044 * S,
        curvX: 3.4 / S,
        curvY: 2.1 / S,
        shellZ: 0.014 * S,
        strapY: 0.044 * S,
        rArm: 0.058 * S * fitMul,
        rRivet: 0.0055 * S,
        rChem: 0.0075 * S,
        hasUpperWing: armorTier === 'standard' || armorTier === 'heavy',
        hasLowerWing: armorTier === 'heavy',
        hasSideBumpers: armorTier === 'heavy',
        isWorn: strapMode === 'worn'
    });

    const matCordura = makeMat('mat_pad_cordura', 'primary_surface', { color: pal.cordura, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShell = makeMat('mat_pad_shell', 'secondary_trim', { color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'carbon_weave' });
    const matTread = makeMat('mat_pad_tread', 'secondary_trim', { color: pal.tread, roughness: 0.68, metalness: 0.03, microKind: 'knurled_grip' });
    const matStrap = makeMat('mat_pad_strap', 'cloth_accent', { color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matLiner = makeMat('mat_pad_liner', 'cloth_accent', { color: pal.liner, roughness: 0.90, metalness: 0.01, microKind: 'rubber' });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matEmissive = makeMat('mat_pad_emissive', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pad_cordura) matByName.mat_pad_cordura.color.set(p.cordura);
        if (matByName.mat_pad_shell) matByName.mat_pad_shell.color.set(p.shell);
        if (matByName.mat_pad_tread) matByName.mat_pad_tread.color.set(p.tread);
        if (matByName.mat_pad_strap) matByName.mat_pad_strap.color.set(p.strap);
        if (matByName.mat_pad_liner) matByName.mat_pad_liner.color.set(p.liner);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_emissive) {
            matByName.mat_pad_emissive.color.set(p.glow);
            setDayEmissive(matByName.mat_pad_emissive, p.glow, 0.22);
            setNightEmissive(matByName.mat_pad_emissive, p.glow, 1.5);
        }
    });

    const bossPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rX = 0.024 * S;
        const rY = 0.028 * S;
        bossPts.push([Math.cos(a) * rX, Math.sin(a) * rY]);
    }

    const rivetGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rRivet * 0.62, -0.004 * S],
        [L.rRivet * 0.62, 0.001 * S],
        [L.rRivet, 0.002 * S],
        [L.rRivet * 0.92, 0.0055 * S],
        [L.rRivet * 0.45, 0.007 * S],
        [0, 0.0072 * S]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const makeBadgeDecal = (sideLabel) => makeCanvasDecal(`decal_tac_badge_${sideLabel}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(28, 28, 36, h - 56);
        ctx.fillStyle = pal.shell;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sideLabel, 46, h * 0.5, 30);
        ctx.fillStyle = pal.badge;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('TAC-04', 82, h * 0.38, w - 108);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BALLISTIC', 82, h * 0.70, w - 108);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });

    const padRoots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const padRoot = markNamedPart(mountPivotAtLocal(`pad_root_${side}_pivot`, animGroup, [sgn * L.pairHalfX, 0, 0], {
            role: 'wearable_pad', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-20, 20] }
        }));
        padRoots[side] = padRoot;

        const padHost = makeOffsetGroup(padRoot, `pad_pose_${side}_offset`, { rot: [0.05, -sgn * 0.24, 0] });

        const cushionMesh = markNamedPart(makeMesh(
            `pad_cushion_${side}`,
            makeCurvedPatch(L.padW, L.padH, L.cushionT, L.curvX, L.curvY, { segX: 10, segY: 10, oval: 0.72 }),
            matCordura
        ));
        padHost.add(cushionMesh);

        const linerMesh = makeMesh(
            `pad_liner_${side}`,
            makeCurvedPatch(L.padW * 0.85, L.padH * 0.85, L.linerT, L.curvX * 1.05, L.curvY * 1.05, { segX: 8, segY: 8, oval: 0.76 }),
            matLiner
        );
        linerMesh.position.set(0, 0, -L.cushionT * 0.42);
        padHost.add(linerMesh);

        const shellMesh = markNamedPart(makeMesh(
            `pad_shell_${side}`,
            makeCurvedPatch(L.capW, L.capH, L.capT, L.curvX * 1.18, L.curvY * 1.32, { segX: 12, segY: 12, oval: 0.82 }),
            matShell
        ));
        shellMesh.position.set(0, 0, L.shellZ);
        padHost.add(shellMesh);

        const bossMesh = makeMesh(
            `pad_boss_${side}`,
            makeBeveledExtrude(bossPts, 0.011 * S, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S }),
            matTread
        );
        bossMesh.position.set(0, 0, L.shellZ + L.capT * 0.42);
        padHost.add(bossMesh);

        for (const [rx, ry, rz] of [[-1, 1, 0.78], [1, 1, -0.78], [-1, -1, -0.78], [1, -1, 0.78]]) {
            const rib = makeMesh(`pad_tread_rib_${side}_${rx > 0 ? 'p' : 'n'}${ry > 0 ? 'u' : 'd'}`, makeRoundedBox(0.013 * S, 0.038 * S, 0.012 * S, 0.003 * S, 1, 2.2), matTread);
            rib.position.set(rx * 0.025 * S, ry * 0.029 * S, L.shellZ + L.capT * 0.24);
            rib.rotation.set(-ry * 0.16, rx * 0.22, rz);
            padHost.add(rib);
        }

        const rivetCoords = [
            [-0.036, 0.038, 0.017], [0.036, 0.038, 0.017],
            [-0.044, 0.000, 0.012], [0.044, 0.000, 0.012],
            [-0.036, -0.038, 0.017], [0.036, -0.038, 0.017]
        ];
        rivetCoords.forEach(([rx, ry, rz], idx) => {
            const riv = makeMesh(`pad_rivet_${side}_${idx + 1}`, rivetGeo, matMetal);
            riv.position.set(rx * S, ry * S, rz * S);
            riv.rotation.set(-ry * 3.8, rx * 5.2, 0);
            padHost.add(riv);
        });

        const hangLoop = makeMesh(
            `pad_hang_loop_${side}`,
            makeTaperedTube([
                [-0.016 * S, L.padH * 0.44, -0.012 * S],
                [-0.014 * S, L.padH * 0.54, -0.020 * S],
                [0.014 * S, L.padH * 0.54, -0.020 * S],
                [0.016 * S, L.padH * 0.44, -0.012 * S]
            ], 0.005 * S, 10, 6, { profile: 'strap', aspect: 0.45 }),
            matStrap
        );
        padHost.add(hangLoop);

        if (L.hasUpperWing) {
            const upPivot = markNamedPart(mountPivotAtLocal(`upper_wing_${side}_pivot`, padHost, [0, L.capH * 0.41, L.shellZ], {
                role: 'armor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 18] }
            }));
            const upOff = makeOffsetGroup(upPivot, `upper_wing_${side}_offset`, { rot: [-openAmount * 0.52, 0, 0] });
            const upPlate = makeMesh(
                `upper_wing_plate_${side}`,
                makeCurvedPatch(L.capW * 0.86, L.wingH, L.capT * 0.82, L.curvX * 1.12, L.curvY * 0.45, { segX: 8, segY: 5, oval: 0.52 }),
                matShell
            );
            upPlate.position.set(0, L.wingH * 0.44, -0.004 * S);
            upOff.add(upPlate);

            for (const kx of [-0.026 * S, 0.026 * S]) {
                const knuckle = makeMesh(`upper_knuckle_${side}_${kx > 0 ? 'p' : 'n'}`, makeRoundedBox(0.014 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.3), matMetal);
                knuckle.position.set(kx, 0.002 * S, -0.002 * S);
                upOff.add(knuckle);
            }
        }

        if (L.hasLowerWing) {
            const loPivot = markNamedPart(mountPivotAtLocal(`lower_wing_${side}_pivot`, padHost, [0, -L.capH * 0.41, L.shellZ], {
                role: 'armor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 42] }
            }));
            const loOff = makeOffsetGroup(loPivot, `lower_wing_${side}_offset`, { rot: [openAmount * 0.52, 0, 0] });
            const loPlate = makeMesh(
                `lower_wing_plate_${side}`,
                makeCurvedPatch(L.capW * 0.82, L.wingH * 0.94, L.capT * 0.80, L.curvX * 1.12, L.curvY * 0.45, { segX: 8, segY: 5, oval: 0.55 }),
                matShell
            );
            loPlate.position.set(0, -L.wingH * 0.42, -0.004 * S);
            loOff.add(loPlate);

            for (const kx of [-0.024 * S, 0.024 * S]) {
                const knuckle = makeMesh(`lower_knuckle_${side}_${kx > 0 ? 'p' : 'n'}`, makeRoundedBox(0.014 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.3), matMetal);
                knuckle.position.set(kx, -0.002 * S, -0.002 * S);
                loOff.add(knuckle);
            }
        }

        if (L.hasSideBumpers) {
            for (const bx of [-1, 1]) {
                const bumper = makeMesh(
                    `side_bumper_${side}_${bx > 0 ? 'p' : 'n'}`,
                    makeRoundedBox(0.018 * S, 0.068 * S, 0.020 * S, 0.005 * S, 2, 2.4),
                    matTread
                );
                bumper.position.set(bx * (L.capW * 0.50), 0, L.shellZ - 0.012 * S);
                bumper.rotation.set(0, bx * 0.52, 0);
                padHost.add(bumper);
            }
        }

        const bucklePivot = markNamedPart(mountPivotAtLocal(
            `buckle_${side}_pivot`,
            padHost,
            [sgn * L.padW * 0.44, L.strapY, -0.024 * S],
            { role: 'latch_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: side === 'l' ? [-75, 0] : [0, 75] } }
        ));
        const buckleOff = makeOffsetGroup(bucklePivot, `buckle_${side}_offset`, { rot: [0, -sgn * openAmount * 0.92, 0] });
        const camBase = makeMesh(`buckle_base_${side}`, makeRoundedBox(0.016 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.3), matMetal);
        camBase.position.set(sgn * 0.006 * S, 0, -0.006 * S);
        const camLever = makeMesh(`buckle_lever_${side}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.020 * S, 0.003 * S, 1, 2.2), matTread);
        camLever.position.set(sgn * 0.014 * S, 0, -0.010 * S);
        buckleOff.add(camBase, camLever);

        for (const [sIdx, sy] of [L.strapY, -L.strapY].entries()) {
            const tag = sIdx === 0 ? 'top' : 'bot';
            if (L.isWorn) {
                const armCenterZ = -L.rArm - 0.012 * S;
                const strapPts = [];
                const steps = 12;
                for (let k = 0; k <= steps; k++) {
                    const ang = -Math.PI * 0.14 + (k / steps) * (Math.PI * 1.28);
                    const px = Math.cos(ang) * (L.padW * 0.46);
                    const pz = armCenterZ - Math.sin(ang) * L.rArm;
                    strapPts.push([px, sy, pz]);
                }
                const strapMesh = makeMesh(
                    `strap_${tag}_${side}`,
                    makeTaperedTube(strapPts, 0.014 * S, 16, 6, { profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0] }),
                    matStrap
                );
                padHost.add(strapMesh);

                const velcroPatch = makeMesh(
                    `strap_velcro_${tag}_${side}`,
                    makeRoundedBox(0.044 * S, 0.024 * S, 0.009 * S, 0.0025 * S, 1, 2.1),
                    matCordura
                );
                velcroPatch.position.set(0, sy, armCenterZ - L.rArm - 0.003 * S);
                padHost.add(velcroPatch);
            } else {
                const tuckedPts = [
                    [L.padW * 0.43, sy, -0.018 * S],
                    [L.padW * 0.22, sy, -0.036 * S],
                    [-L.padW * 0.22, sy, -0.036 * S],
                    [-L.padW * 0.43, sy, -0.018 * S]
                ];
                const tuckedStrap = makeMesh(
                    `strap_tucked_${tag}_${side}`,
                    makeTaperedTube(tuckedPts, 0.013 * S, 10, 6, { profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0] }),
                    matStrap
                );
                padHost.add(tuckedStrap);
            }

            const anchorRing = makeMesh(
                `strap_anchor_${tag}_${side}`,
                makeRoundedBox(0.012 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.2),
                matMetal
            );
            anchorRing.position.set(-sgn * L.padW * 0.44, sy, -0.020 * S);
            padHost.add(anchorRing);
        }

        if (side === 'l') {
            const iffPod = markNamedPart(makeMesh('iff_strobe_pod_l', makeRoundedBox(0.022 * S, 0.036 * S, 0.020 * S, 0.005 * S, 2, 2.4), matTread));
            iffPod.position.set(L.padW * 0.45, -0.004 * S, 0.002 * S);
            iffPod.rotation.set(0, 0.48, 0);
            const iffLens = makeMesh('iff_strobe_lens_l', makeRoundedBox(0.009 * S, 0.022 * S, 0.008 * S, 0.0025 * S, 1, 2.2), matEmissive, false);
            iffLens.position.set(0.010 * S, 0, 0.004 * S);
            iffPod.add(iffLens);
            padHost.add(iffPod);
        } else {
            const chemLoop = makeMesh(
                'chem_holder_loop_r',
                makeRoundedBox(0.020 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.2),
                matStrap
            );
            chemLoop.position.set(-L.padW * 0.45, -0.004 * S, -0.002 * S);
            chemLoop.rotation.set(0, -0.46, 0);
            const chemBodyGeo = makeLatheProfile([
                [0, -0.032 * S], [L.rChem, -0.032 * S], [L.rChem, 0.020 * S],
                [L.rChem * 0.78, 0.024 * S], [0, 0.024 * S]
            ], 8);
            const chemBody = makeMesh('chem_stick_body_r', chemBodyGeo, matTread);
            chemBody.position.set(-0.006 * S, 0, 0.002 * S);
            const chemTipGeo = makeLatheProfile([
                [0, 0.018 * S], [L.rChem * 0.85, 0.018 * S], [L.rChem * 0.85, 0.034 * S],
                [L.rChem * 0.45, 0.038 * S], [0, 0.038 * S]
            ], 8);
            const chemTip = makeMesh('chem_stick_tip_r', chemTipGeo, matEmissive, false);
            chemTip.position.set(-0.006 * S, 0, 0.002 * S);
            chemLoop.add(chemBody, chemTip);
            padHost.add(chemLoop);
        }

        const badgeMat = makeBadgeDecal(side.toUpperCase());
        mountSurfaceDecal(`pad_badge_${side}`, shellMesh, badgeMat, [L.capW * 0.46, L.capH * 0.20], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, -0.032 * S], conformToSurface: 'auto', parent: padHost
        });

        addAutoCollider([padRoot], { name: `col_elbow_pad_${side}`, type: 'box', parentNode: padRoot, layer: 'equipment' });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('slot_1', padRoots.l, [L.padW * 0.50, -0.004 * S, 0.006 * S], [0, 0.48, 0], { accepts: ['vfx_status'] });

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