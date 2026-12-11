// Asset: tactical_knee_guard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated ballistic knee guard with hinged lower shin plate, quick-release cam buckles,
// wrap-around dual straps, and asymmetric tactical IFF strobe pod.

export const meta = {
    id: 'tactical_knee_guard',
    name: 'Tactical Knee Guard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_armor', 'articulated_hinge', 'quick_release_buckle'],
    sceneTags: ['tactical', 'armor', 'knee_guard', 'wearable', 'scifi_trooper', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coyote_ops', options: ['coyote_ops', 'urban_swat', 'cyber_medic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSideBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coyote Ops Standard',
            values: { colorway: 'coyote_ops', fitClearance: 1.0, armorTier: 2, hasSideBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Minimal',
            values: { colorway: 'urban_swat', fitClearance: 0.9, armorTier: 1, hasSideBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Breacher',
            values: { colorway: 'urban_swat', fitClearance: 1.15, armorTier: 3, hasSideBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Flex Active',
            values: { colorway: 'cyber_medic', fitClearance: 1.0, armorTier: 2, hasSideBeacon: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Medic Exo-Plate',
            values: { colorway: 'cyber_medic', fitClearance: 1.05, armorTier: 3, hasSideBeacon: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_elbow_pad', 'tactical_combat_helmet', 'modular_plate_carrier', 'combat_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coyote_ops', 'urban_swat', 'cyber_medic'], 'coyote_ops');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const armorTier = clampInt(options.armorTier, 1, 3, 2);
    const hasSideBeacon = options.hasSideBeacon !== undefined ? Boolean(options.hasSideBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, armorTier, hasSideBeacon, openAmount, nightMode, scale: S });

    const PALETTES = {
        coyote_ops: {
            shell: '#8C7250',
            cordura: '#4A4338',
            foam: '#35312B',
            rubber: '#2B2E33',
            metal: '#5E6670',
            accentMetal: '#D4A24C',
            beacon: '#FF9E2C',
            decalBg: '#23262B',
            decalFg: '#E2C285'
        },
        urban_swat: {
            shell: '#3A414A',
            cordura: '#262B31',
            foam: '#1F2329',
            rubber: '#1C2025',
            metal: '#B8C4D0',
            accentMetal: '#7E8894',
            beacon: '#00E5FF',
            decalBg: '#181C21',
            decalFg: '#8FD3F4'
        },
        cyber_medic: {
            shell: '#DCE4EC',
            cordura: '#364252',
            foam: '#252E3B',
            rubber: '#2A3038',
            metal: '#B8C4D0',
            accentMetal: '#C93B4B',
            beacon: '#FF3B6B',
            decalBg: '#222A36',
            decalFg: '#FF8A80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coyote_ops;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: armorTier
    });
    const clearanceMul = clamp(fitClearance * (clr.strapClearance ? 1.0 : 1.0), 0.9, 1.2, 1.0);

    const rCavity = 0.064 * S * clearanceMul;
    const cradleW = 0.168 * S * clearanceMul;
    const cradleH = 0.176 * S;
    const shellW = 0.132 * S * clearanceMul;
    const shellH = 0.138 * S;
    const padZ = rCavity + 0.008 * S;
    const shellZ = padZ + 0.017 * S;

    const L = strictLayout({
        S,
        rCavity,
        cradleW,
        cradleH,
        cradleThick: 0.014 * S,
        foamThick: 0.012 * S,
        padZ,
        shellW,
        shellH,
        shellThick: 0.016 * S,
        shellZ,
        capZ: shellZ + 0.015 * S,
        strapY: 0.056 * S,
        strapAnchorX: cradleW * 0.44,
        strapAnchorZ: padZ - 0.036 * S,
        strapBackZ: -rCavity - 0.006 * S,
        buckleX: cradleW * 0.48,
        buckleZ: padZ - 0.022 * S,
        shinHingeY: -shellH * 0.48,
        shinHingeZ: shellZ - 0.006 * S,
        shinH: (armorTier === 3 ? 0.088 : 0.072) * S,
        shinW: shellW * (armorTier === 3 ? 0.92 : 0.80),
        rRivet: 0.0075 * S,
        rPin: 0.006 * S,
        rStud: 0.0065 * S
    });

    const matShell = makeMat('mat_knee_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCordura = makeMat('mat_knee_cordura', 'cloth_accent', {
        color: pal.cordura, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoam = makeMat('mat_knee_foam', 'primary_surface', {
        color: pal.foam, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_knee_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_knee_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matAccentMetal = makeMat('mat_knee_accent_metal', 'metal_hardware', {
        color: pal.accentMetal, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_knee_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.decalFg;
        for (let i = 0; i < 4; i++) {
            const x0 = 42 + i * 34;
            ctx.beginPath();
            ctx.moveTo(x0, 46);
            ctx.lineTo(x0 + 18, 46);
            ctx.lineTo(x0 + 6, 86);
            ctx.lineTo(x0 - 12, 86);
            ctx.closePath();
            ctx.fill();
        }
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K-09 AEGIS', w * 0.5, h * 0.44, w - 72);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('BALLISTIC // SPEC-IV', w * 0.5, h * 0.64, w - 72);
        for (let b = 0; b < 18; b++) {
            const bw = (b % 3 === 0) ? 10 : 5;
            ctx.fillRect(72 + b * 20, h * 0.76, bw, 46);
        }
    }, {
        width: 512, height: 320, roughness: 0.48, metalness: 0.06, transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coyote_ops;
        if (matByName.mat_knee_shell) matByName.mat_knee_shell.color.set(p.shell);
        if (matByName.mat_knee_cordura) matByName.mat_knee_cordura.color.set(p.cordura);
        if (matByName.mat_knee_foam) matByName.mat_knee_foam.color.set(p.foam);
        if (matByName.mat_knee_rubber) matByName.mat_knee_rubber.color.set(p.rubber);
        if (matByName.mat_knee_metal) matByName.mat_knee_metal.color.set(p.metal);
        if (matByName.mat_knee_accent_metal) matByName.mat_knee_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.28);
            setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.5);
        }
    });

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet * 1.15, 0],
        [L.rRivet * 1.15, 0.004 * S],
        [L.rRivet * 0.92, 0.0075 * S],
        [L.rRivet * 0.45, 0.0095 * S],
        [0, 0.0098 * S]
    ], 10);
    rivetGeo.rotateX(Math.PI * 0.5);

    const studGeo = makeLatheProfile([
        [0, 0],
        [L.rStud * 1.15, 0],
        [L.rStud * 1.1, 0.005 * S],
        [L.rStud * 0.72, 0.011 * S],
        [0, 0.012 * S]
    ], 10);
    studGeo.rotateX(Math.PI * 0.5);

    // 1. Primary Inner Ballistic Cordura Cradle & Contoured Foam Liner
    const cradleGroup = markNamedPart(makeGroup('cradle_assembly'));
    animGroup.add(cradleGroup);

    const cradleGeo = makeCurvedPatch(L.cradleW, L.cradleH, L.cradleThick, 2.35, 0.42, { segX: 16, segY: 12, oval: 0.28 });
    const cradleMesh = markNamedPart(makeMesh('cordura_cradle_body', cradleGeo, matCordura));
    cradleMesh.position.set(0, 0, L.padZ);
    cradleGroup.add(cradleMesh);

    const foamGeo = makeCurvedPatch(L.cradleW * 0.88, L.cradleH * 0.88, L.foamThick, 2.45, 0.46, { segX: 14, segY: 10, oval: 0.26 });
    const foamMesh = makeMesh('inner_memory_foam_liner', foamGeo, matFoam);
    foamMesh.position.set(0, 0, L.padZ - 0.010 * S);
    cradleGroup.add(foamMesh);

    // Upper and lower padded rim collars
    for (const [idx, ySign] of [-1, 1].entries()) {
        const yRim = ySign * (L.cradleH * 0.44);
        const rimPts = [
            [-L.cradleW * 0.40, yRim, L.padZ - 0.032 * S],
            [-L.cradleW * 0.22, yRim + ySign * 0.008 * S, L.padZ - 0.006 * S],
            [0, yRim + ySign * 0.012 * S, L.padZ + 0.003 * S],
            [L.cradleW * 0.22, yRim + ySign * 0.008 * S, L.padZ - 0.006 * S],
            [L.cradleW * 0.40, yRim, L.padZ - 0.032 * S]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.008 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.008 * S], 14, 8);
        const rimMesh = makeMesh(idx === 0 ? 'cradle_rim_bot' : 'cradle_rim_top', rimGeo, matRubber);
        cradleGroup.add(rimMesh);
    }

    // 2. Dual Wrap-Around Ballistic Straps & Rear Anti-Chafe Comfort Bridge (Back-3/4 Polish)
    const strapGroup = markNamedPart(makeGroup('rear_strap_harness'));
    animGroup.add(strapGroup);

    const rearBridge = makeMesh('rear_neoprene_bridge', makeRoundedBox(0.052 * S, L.strapY * 2.25, 0.012 * S, 0.004 * S, 2, 2.4), matFoam);
    rearBridge.position.set(0, 0, L.strapBackZ - 0.005 * S);
    strapGroup.add(rearBridge);

    const rearSpineRib = makeMesh('rear_bridge_spine', makeRoundedBox(0.016 * S, L.strapY * 1.95, 0.010 * S, 0.003 * S, 2, 2.3), matRubber);
    rearSpineRib.position.set(0, 0, L.strapBackZ - 0.011 * S);
    strapGroup.add(rearSpineRib);

    for (const [sIdx, ySgn] of [-1, 1].entries()) {
        const yPos = ySgn * L.strapY;
        const strapPts = [
            [-L.strapAnchorX, yPos, L.strapAnchorZ + 0.012 * S],
            [-L.rCavity * 1.06, yPos, 0.002 * S],
            [-L.rCavity * 0.84, yPos, L.strapBackZ * 0.78],
            [0, yPos, L.strapBackZ],
            [L.rCavity * 0.84, yPos, L.strapBackZ * 0.78],
            [L.rCavity * 1.06, yPos, 0.002 * S],
            [L.strapAnchorX, yPos, L.strapAnchorZ + 0.012 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 22, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0] });
        strapGroup.add(makeMesh(sIdx === 0 ? 'elastic_strap_lower' : 'elastic_strap_upper', strapGeo, matCordura));

        // Rear tri-glide adjuster buckle
        const triGlide = makeMesh(
            sIdx === 0 ? 'rear_triglide_lower' : 'rear_triglide_upper',
            makeRecessedPanel(0.028 * S, 0.032 * S, 0.010 * S, 0.005 * S, 0.005 * S, 0.002 * S, { face: '-z' }),
            matMetal
        );
        triGlide.position.set(0.022 * S * ySgn, yPos, L.strapBackZ - 0.006 * S);
        strapGroup.add(triGlide);

        // Strap retainer keeper loop
        const keeper = makeMesh(
            sIdx === 0 ? 'strap_keeper_lower' : 'strap_keeper_upper',
            makeRoundedBox(0.012 * S, 0.034 * S, 0.011 * S, 0.003 * S, 2, 2.3),
            matRubber
        );
        keeper.position.set(-0.024 * S * ySgn, yPos, L.strapBackZ - 0.004 * S);
        strapGroup.add(keeper);
    }

    // 3. Primary Hard-Shell Polymer Patella Plate & Non-Slip Impact Cap
    const shellGroup = markNamedPart(makeGroup('patella_armor_shell'));
    animGroup.add(shellGroup);

    const shellGeo = makeCurvedPatch(L.shellW, L.shellH, L.shellThick, 1.85, 0.58, { segX: 16, segY: 12, oval: 0.32 });
    const shellMesh = markNamedPart(makeMesh('patella_main_shell', shellGeo, matShell));
    shellMesh.position.set(0, 0.004 * S, L.shellZ);
    shellGroup.add(shellMesh);

    // Sculpted hexagonal ballistic impact cap
    const capW = L.shellW * 0.38;
    const capH = L.shellH * 0.36;
    const capPts = [
        [-capW * 0.62, capH],
        [capW * 0.62, capH],
        [capW, capH * 0.36],
        [capW * 0.88, -capH * 0.52],
        [capW * 0.48, -capH],
        [-capW * 0.48, -capH],
        [-capW * 0.88, -capH * 0.52],
        [-capW, capH * 0.36]
    ];
    const capGeo = makeBeveledExtrude(capPts, 0.014 * S, 0.0045 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('impact_tread_cap', capGeo, matRubber));
    capMesh.position.set(0, 0.006 * S, L.capZ - 0.004 * S);
    shellGroup.add(capMesh);

    // Recessed tactical nameplate bay on front of impact cap + 512px decal
    const plateW = capW * 1.18;
    const plateH = capH * 0.72;
    const badgeBay = makeMesh(
        'tactical_badge_bay',
        makeRecessedPanel(plateW, plateH, 0.009 * S, 0.005 * S, 0.004 * S, 0.002 * S, { face: '+z' }),
        matShell
    );
    badgeBay.position.set(0, 0.008 * S, L.capZ + 0.007 * S);
    shellGroup.add(badgeBay);

    mountSurfaceDecal('knee_stencil_decal', badgeBay, matStencilDecal, [plateW * 0.78, plateH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: shellGroup
    });

    // Horizontal non-slip traction ribs above and below badge bay
    for (const [rIdx, ry] of [-0.032, 0.044].entries()) {
        const rib = makeMesh(
            rIdx === 0 ? 'traction_rib_bot' : 'traction_rib_top',
            makeRoundedBox(capW * 1.05, 0.008 * S, 0.009 * S, 0.0025 * S, 2, 2.3),
            matRubber
        );
        rib.position.set(0, ry * S, L.capZ + 0.007 * S);
        shellGroup.add(rib);
    }

    // 6 Chunky Steel Shell-Mounting Rivets + Side Bumper Rails
    const rivetCoords = [
        [-0.40, 0.38], [0.40, 0.38],
        [-0.44, 0.02], [0.44, 0.02],
        [-0.36, -0.36], [0.36, -0.36]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rxFrac, ryFrac] = rivetCoords[i];
        const rx = rxFrac * L.shellW;
        const ry = ryFrac * L.shellH + 0.004 * S;
        const curveDrop = 1.85 * rx * rx + 0.58 * ry * ry;
        const rz = L.shellZ + L.shellThick * 0.35 - curveDrop;
        const rivet = makeMesh(`shell_rivet_${i + 1}`, rivetGeo, i % 2 === 0 ? matMetal : matAccentMetal);
        rivet.position.set(rx, ry, rz);
        rivet.rotation.y = rxFrac * 0.55;
        rivet.rotation.x = -ryFrac * 0.25;
        shellGroup.add(rivet);
    }

    // Twin sculpted side bumper rails
    for (const [bIdx, sgn] of [-1, 1].entries()) {
        const rail = makeMesh(
            bIdx === 0 ? 'side_bumper_rail_r' : 'side_bumper_rail_l',
            makeRoundedBox(0.014 * S, L.shellH * 0.68, 0.018 * S, 0.004 * S, 2, 2.4),
            matRubber
        );
        rail.position.set(sgn * (L.shellW * 0.47), 0.004 * S, L.shellZ - 0.014 * S);
        rail.rotation.y = sgn * 0.42;
        shellGroup.add(rail);
    }

    // 4. Structure Tier >= 2: Side Bolster Wings & Upper Thigh Brow Deflector
    if (armorTier >= 2) {
        const browGeo = makeCurvedPatch(L.shellW * 0.84, 0.042 * S, 0.012 * S, 1.8, 0.45, { segX: 12, segY: 6, oval: 0.25 });
        const browMesh = markNamedPart(makeMesh('upper_thigh_brow_plate', browGeo, matShell));
        browMesh.position.set(0, L.shellH * 0.52, L.shellZ - 0.008 * S);
        browMesh.rotation.x = -0.18;
        shellGroup.add(browMesh);

        for (const [sIdx, sgn] of [-1, 1].entries()) {
            const bridge = makeStrutBetween(
                sIdx === 0 ? 'brow_bridge_r' : 'brow_bridge_l',
                [sgn * 0.028 * S, L.shellH * 0.36, L.shellZ - 0.004 * S],
                [sgn * 0.028 * S, L.shellH * 0.52, L.shellZ - 0.012 * S],
                0.0065 * S, matMetal, { embed: 0.008 * S, parent: shellGroup }
            );
            bridge.castShadow = true;

            const wing = makeMesh(
                sIdx === 0 ? 'side_bolster_wing_r' : 'side_bolster_wing_l',
                makeRoundedBox(0.018 * S, 0.088 * S, 0.042 * S, 0.005 * S, 2, 2.4),
                matShell
            );
            wing.position.set(sgn * (L.cradleW * 0.45), -0.002 * S, L.padZ - 0.026 * S);
            wing.rotation.y = sgn * 0.62;
            cradleGroup.add(wing);

            const grommet = makeMesh(sIdx === 0 ? 'wing_grommet_r' : 'wing_grommet_l', rivetGeo, matAccentMetal);
            grommet.position.set(sgn * (L.cradleW * 0.48), 0.014 * S, L.padZ - 0.026 * S);
            grommet.rotation.y = sgn * 1.15;
            cradleGroup.add(grommet);
        }
    }

    // 5. Structure Tier === 3: Heavy Breaching Exo-Bars & Hardened Ground-Anchor Studs
    if (armorTier === 3) {
        const studOffsets = [
            [-capW * 0.72, capH * 0.58],
            [capW * 0.72, capH * 0.58],
            [-capW * 0.64, -capH * 0.62],
            [capW * 0.64, -capH * 0.62]
        ];
        for (let i = 0; i < studOffsets.length; i++) {
            const [sx, sy] = studOffsets[i];
            const stud = makeMesh(`breacher_skid_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(sx, sy + 0.006 * S, L.capZ + 0.004 * S);
            shellGroup.add(stud);
        }

        for (const [eIdx, sgn] of [-1, 1].entries()) {
            makeStrutBetween(
                eIdx === 0 ? 'exo_guard_bar_r' : 'exo_guard_bar_l',
                [sgn * (L.shellW * 0.40), L.shellH * 0.42, L.shellZ - 0.006 * S],
                [sgn * (L.shellW * 0.42), -L.shellH * 0.38, L.shellZ - 0.006 * S],
                0.006 * S, matMetal, { embed: 0.010 * S, parent: shellGroup }
            );
        }

        const upperCrest = makeMesh('heavy_brow_crest', makeRoundedBox(L.shellW * 0.48, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.3), matAccentMetal);
        upperCrest.position.set(0, L.shellH * 0.54, L.shellZ - 0.001 * S);
        shellGroup.add(upperCrest);
    }

    // 6. Asymmetric Hero Focal Accent: Lateral Tactical IFF Strobe / Telemetry Pod (+X Side)
    if (hasSideBeacon) {
        const podGroup = markNamedPart(makeGroup('tactical_iff_beacon_pod'));
        podGroup.position.set(L.cradleW * 0.47, 0.032 * S, L.padZ - 0.018 * S);
        podGroup.rotation.y = 0.72;
        cradleGroup.add(podGroup);

        const podHousing = makeMesh('beacon_pod_housing', makeRoundedBox(0.026 * S, 0.044 * S, 0.020 * S, 0.005 * S, 2, 2.4), matRubber);
        podGroup.add(podHousing);

        const podBezel = makeMesh(
            'beacon_emitter_bezel',
            makeRecessedPanel(0.018 * S, 0.022 * S, 0.007 * S, 0.003 * S, 0.0035 * S, 0.0015 * S, { face: '+z' }),
            matMetal
        );
        podBezel.position.set(0, 0.005 * S, 0.010 * S);
        podGroup.add(podBezel);

        const ledCore = makeMesh('beacon_led_core', makeRoundedBox(0.010 * S, 0.012 * S, 0.005 * S, 0.002 * S, 2, 2.2), matBeacon, false);
        ledCore.position.set(0, 0.005 * S, 0.0115 * S);
        podGroup.add(ledCore);

        const ledLens = makeMesh('beacon_lens_dome', makeRoundedBox(0.013 * S, 0.015 * S, 0.005 * S, 0.003 * S, 2, 2.6), matLens, false);
        ledLens.position.set(0, 0.005 * S, 0.0135 * S);
        podGroup.add(ledLens);

        const toggleSwitch = makeMesh('beacon_toggle_switch', makeRoundedBox(0.008 * S, 0.005 * S, 0.008 * S, 0.0015 * S, 2, 2.2), matAccentMetal);
        toggleSwitch.position.set(0, -0.013 * S, 0.010 * S);
        podGroup.add(toggleSwitch);

        const microAntenna = makeMesh(
            'beacon_micro_antenna',
            makeTaperedTube([[0.004 * S, 0.018 * S, 0], [0.006 * S, 0.042 * S, -0.005 * S]], [0.0032 * S, 0.0016 * S], 8, 6),
            matMetal
        );
        podGroup.add(microAntenna);

        addSocket('beacon_fx', podGroup, [0, 0.005 * S, 0.018 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    // 7. Articulated Hinge #1: Lower Shin Flex Guard (shin_guard_pivot -> shin_guard_offset)
    const shinPivot = markNamedPart(mountPivotAtLocal('shin_guard_pivot', animGroup, [0, L.shinHingeY, L.shinHingeZ], {
        role: 'shin_flex_guard', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 55] }, defaultOpenRatio: 0
    }));
    const shinOffset = makeOffsetGroup(shinPivot, 'shin_guard_offset', { rot: [openAmount * 0.62, 0, 0] });

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rPin * 1.35, -0.011 * S],
        [L.rPin * 1.45, -0.008 * S],
        [L.rPin * 1.45, 0.008 * S],
        [L.rPin * 1.35, 0.011 * S],
        [0, 0.011 * S]
    ], 10);
    hingeBarrelGeo.rotateZ(-Math.PI * 0.5);

    for (const [hIdx, sgn] of [-1, 1].entries()) {
        const knuckle = makeMesh(hIdx === 0 ? 'shin_hinge_knuckle_r' : 'shin_hinge_knuckle_l', hingeBarrelGeo, matMetal);
        knuckle.position.set(sgn * (L.shinW * 0.30), 0, -0.002 * S);
        shinOffset.add(knuckle);

        const strapLink = makeStrutBetween(
            hIdx === 0 ? 'shin_hinge_link_r' : 'shin_hinge_link_l',
            [sgn * (L.shinW * 0.30), 0.008 * S, -0.002 * S],
            [sgn * (L.shinW * 0.30), -L.shinH * 0.36, -0.004 * S],
            0.0055 * S, matRubber, { embed: 0.006 * S, parent: shinOffset }
        );
        strapLink.castShadow = true;
    }

    const shinPlateGeo = makeCurvedPatch(L.shinW, L.shinH, 0.013 * S, 1.75, 0.35, { segX: 12, segY: 8, oval: 0.24 });
    const shinPlate = markNamedPart(makeMesh('lower_shin_shield_plate', shinPlateGeo, matShell));
    shinPlate.position.set(0, -L.shinH * 0.50, -0.002 * S);
    shinOffset.add(shinPlate);

    const shinBumper = makeMesh('lower_shin_rubber_lip', makeRoundedBox(L.shinW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.3), matRubber);
    shinBumper.position.set(0, -L.shinH * 0.88, -0.004 * S);
    shinOffset.add(shinBumper);

    for (const [srIdx, sgn] of [-1, 1].entries()) {
        const shinRivet = makeMesh(srIdx === 0 ? 'shin_rivet_r' : 'shin_rivet_l', rivetGeo, matAccentMetal);
        shinRivet.position.set(sgn * (L.shinW * 0.28), -L.shinH * 0.45, 0.003 * S);
        shinRivet.rotation.y = sgn * 0.32;
        shinOffset.add(shinRivet);
    }

    if (armorTier === 3) {
        const shinKeel = makeMesh('shin_armor_keel', makeRoundedBox(0.018 * S, L.shinH * 0.72, 0.014 * S, 0.004 * S, 2, 2.3), matRubber);
        shinKeel.position.set(0, -L.shinH * 0.48, 0.006 * S);
        shinOffset.add(shinKeel);
    }

    // 8. Articulated Hinges #2 & #3: Quick-Release Lateral Cam Buckles (buckle_l_pivot / buckle_r_pivot)
    const pinGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rPin * 0.78, -0.014 * S],
        [L.rPin * 0.78, 0.014 * S],
        [0, 0.014 * S]
    ], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bPivot = markNamedPart(mountPivotAtLocal(`buckle_${side}_pivot`, animGroup, [sgn * L.buckleX, -L.strapY, L.buckleZ], {
            role: 'quick_release_buckle', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [0, 75] : [-75, 0] }, defaultOpenRatio: 0
        }));
        const bOffset = makeOffsetGroup(bPivot, `buckle_${side}_offset`, { rot: [0, sgn * openAmount * 0.85, 0] });

        const buckleBody = makeMesh(`buckle_body_${side}`, makeRoundedBox(0.012 * S, 0.032 * S, 0.036 * S, 0.0035 * S, 2, 2.3), matMetal);
        buckleBody.position.set(sgn * 0.005 * S, 0, -0.014 * S);
        bOffset.add(buckleBody);

        const buckleTab = makeMesh(`buckle_thumb_tab_${side}`, makeRoundedBox(0.010 * S, 0.022 * S, 0.016 * S, 0.003 * S, 2, 2.3), matRubber);
        buckleTab.position.set(sgn * 0.008 * S, 0, -0.032 * S);
        bOffset.add(buckleTab);

        const bucklePin = makeMesh(`buckle_lock_pin_${side}`, pinGeo, matAccentMetal);
        bucklePin.position.set(0, 0, 0);
        bOffset.add(bucklePin);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider([cradleGroup, shellGroup], { name: 'col_knee_shell', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([shinOffset], { name: 'col_shin_guard', type: 'box', parentNode: shinPivot, layer: 'equipment' });
    addAutoCollider([strapGroup], { name: 'col_rear_straps', type: 'box', parentNode: animGroup, layer: 'equipment' });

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