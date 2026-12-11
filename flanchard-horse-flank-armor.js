// Asset: flanchard_horse_flank_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Medieval articulated horse flank armor (barding flanchards) with dorsal saddle yoke, stirrup cutouts, lower lames, and asymmetric cavalry gear.
export const meta = {
    id: 'flanchard_horse_flank_armor',
    name: 'Flanchard Horse Flank Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_mount_barding', 'hinged_flank_plates', 'saddlebag_mount'],
    sceneTags: ['flanchard', 'barding', 'horse_armor', 'medieval', 'knight', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_joust', 'obsidian_knight'] },
        barrelWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        flareAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasLowerLames: { type: 'boolean', group: 'structure', default: true },
        hasFlutingAndGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Destrier Steel', values: { colorway: 'royal_steel', barrelWidth: 1.0, flareAmount: 0.0, hasLowerLames: true, hasFlutingAndGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Courser Guard', values: { colorway: 'royal_steel', barrelWidth: 0.85, flareAmount: 0.0, hasLowerLames: false, hasFlutingAndGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Joust Barding', values: { colorway: 'gilded_joust', barrelWidth: 1.25, flareAmount: 0.4, hasLowerLames: true, hasFlutingAndGear: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Night Watch', values: { colorway: 'obsidian_knight', barrelWidth: 1.05, flareAmount: 0.2, hasLowerLames: true, hasFlutingAndGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flared Parade Plate', values: { colorway: 'gilded_joust', barrelWidth: 1.1, flareAmount: 0.8, hasLowerLames: false, hasFlutingAndGear: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chamfron_horse_head_armor', 'medieval_warhorse_mount', 'paladin_kite_shield', 'jousting_tournament_lance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_joust', 'obsidian_knight'], 'royal_steel');
    const barrelWidth = clamp(options.barrelWidth, 0.85, 1.25, 1.0);
    const flareAmount = clamp(options.flareAmount, 0.0, 1.0, 0.0);
    const hasLowerLames = options.hasLowerLames !== undefined ? Boolean(options.hasLowerLames) : true;
    const hasFlutingAndGear = options.hasFlutingAndGear !== undefined ? Boolean(options.hasFlutingAndGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, barrelWidth, flareAmount, hasLowerLames, hasFlutingAndGear, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0', iron: '#4A525D', trim: '#D4A24C', leather: '#5A3A22',
            liner: '#2F6FD6', accent: '#C93B4B', core: '#FF9E2C'
        },
        gilded_joust: {
            steel: '#D8DFE8', iron: '#565E6B', trim: '#E5B454', leather: '#6E4726',
            liner: '#C93B4B', accent: '#2F6FD6', core: '#FF9E2C'
        },
        obsidian_knight: {
            steel: '#3A414A', iron: '#262B32', trim: '#B8893D', leather: '#3F2A1A',
            liner: '#5C2232', accent: '#C93B4B', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance: barrelWidth,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        barrelHalfW: Math.max(0.28 * S * barrelWidth, (clr.collarHalfW || 0.26) * 1.18 * S * barrelWidth),
        yokeArchDrop: 0.14 * S,
        yokeHalfL: 0.25 * S,
        hingeX: 0.31 * S * barrelWidth,
        hingeY: -0.13 * S,
        plateHalfL: 0.43 * S,
        upperPlateH: 0.34 * S,
        plateThick: 0.024 * S,
        lameHalfL: 0.35 * S,
        lameH: 0.15 * S,
        lameThick: 0.020 * S,
        stirrupCutW: 0.14 * S,
        stirrupCutD: 0.11 * S,
        rRivet: 0.011 * S,
        rBoss: 0.042 * S,
        rGem: 0.018 * S,
        rPin: 0.012 * S,
        rRing: 0.036 * S
    });

    const matSteel = makeMat('mat_flanchard_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_flanchard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_flanchard_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_flanchard_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.74, metalness: 0.03,
        microKind: 'leather'
    });
    const matLiner = makeMat('mat_flanchard_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_flanchard_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false
    });

    const matHeraldry = makeCanvasDecal('mat_flanchard_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.liner,
            primaryColor: pal.trim,
            accentColor: pal.accent,
            transparentBg: false
        });
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_flanchard_steel) matByName.mat_flanchard_steel.color.set(p.steel);
        if (matByName.mat_flanchard_trim) matByName.mat_flanchard_trim.color.set(p.trim);
        if (matByName.mat_flanchard_iron) matByName.mat_flanchard_iron.color.set(p.iron);
        if (matByName.mat_flanchard_leather) matByName.mat_flanchard_leather.color.set(p.leather);
        if (matByName.mat_flanchard_liner) matByName.mat_flanchard_liner.color.set(p.liner);
        if (matByName.mat_flanchard_core) {
            matByName.mat_flanchard_core.color.set(p.core);
            setDayEmissive(matByName.mat_flanchard_core, p.core, 0.18);
            setNightEmissive(matByName.mat_flanchard_core, p.core, 1.45);
        }
    });

    // ---- 1. Dorsal Saddle-Bridge Yoke & Harness (Mounted on animGroup) ----
    const yokeGroup = markNamedPart(makeGroup('dorsal_saddle_yoke'));
    animGroup.add(yokeGroup);

    const spinePad = markNamedPart(makeMesh(
        'yoke_spine_pad',
        makeRoundedBox(0.24 * S * barrelWidth, 0.052 * S, L.yokeHalfL * 2.18, 0.018 * S, 2, 2.5),
        matLiner
    ));
    spinePad.position.set(0, -0.010 * S, 0);
    yokeGroup.add(spinePad);

    const spinePlate = markNamedPart(makeMesh(
        'yoke_spine_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * barrelWidth, 0.036 * S, L.yokeHalfL * 1.95, 0.012 * S, 2, 2.4), 0.14),
        matSteel
    ));
    spinePlate.position.set(0, 0.016 * S, 0);
    yokeGroup.add(spinePlate);

    const spineTrim = makeMesh(
        'yoke_spine_crest',
        makeRoundedBox(0.042 * S, 0.022 * S, L.yokeHalfL * 1.82, 0.008 * S, 2, 2.5),
        matTrim
    );
    spineTrim.position.set(0, 0.036 * S, 0);
    yokeGroup.add(spineTrim);

    // Front and rear arched saddle ribs spanning across the horse's back
    for (const [idx, zArch] of [L.yokeHalfL * 0.84, -L.yokeHalfL * 0.84].entries()) {
        const tag = idx === 0 ? 'front' : 'rear';
        const archPts = [
            [-L.hingeX - 0.015 * S, L.hingeY - 0.010 * S, zArch],
            [-L.hingeX * 0.78, -0.028 * S, zArch],
            [-L.hingeX * 0.36, 0.024 * S, zArch],
            [0, 0.034 * S, zArch],
            [L.hingeX * 0.36, 0.024 * S, zArch],
            [L.hingeX * 0.78, -0.028 * S, zArch],
            [L.hingeX + 0.015 * S, L.hingeY - 0.010 * S, zArch]
        ];
        const archBelt = markNamedPart(makeMesh(
            `yoke_arch_leather_${tag}`,
            makeTaperedTube(archPts, 0.032 * S, 18, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }),
            matLeather
        ));
        yokeGroup.add(archBelt);

        const archSteel = makeMesh(
            `yoke_arch_steel_${tag}`,
            makeTaperedTube(archPts.map(([x, y, z]) => [x * 0.96, y + 0.014 * S, z]), 0.022 * S, 16, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1] }),
            matIron
        );
        yokeGroup.add(archSteel);

        // Center saddle-pommel / cantle harness ring
        const zRing = zArch + (idx === 0 ? 0.048 * S : -0.048 * S);
        const strapLoop = makeMesh(
            `yoke_ring_loop_${tag}`,
            makeRoundedBox(0.056 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.4),
            matLeather
        );
        strapLoop.position.set(0, 0.012 * S, zArch + (idx === 0 ? 0.028 * S : -0.028 * S));
        yokeGroup.add(strapLoop);

        const harnessRing = makeMesh(
            `yoke_harness_ring_${tag}`,
            new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 16),
            matTrim
        );
        harnessRing.rotation.x = Math.PI * 0.5;
        harnessRing.position.set(0, 0.010 * S, zRing);
        yokeGroup.add(harnessRing);
    }

    // ---- 2. Shared Flanchard Plate & Lower Lame 2D Profiles (u -> +Z, v -> +Y) ----
    const upperPts = [
        [-L.plateHalfL, -0.04 * S],
        [-L.plateHalfL * 0.82, 0.018 * S],
        [-L.stirrupCutW * 1.18, 0.022 * S],
        [-L.stirrupCutW * 0.92, -L.stirrupCutD * 0.72],
        [-L.stirrupCutW * 0.42, -L.stirrupCutD],
        [L.stirrupCutW * 0.42, -L.stirrupCutD],
        [L.stirrupCutW * 0.92, -L.stirrupCutD * 0.72],
        [L.stirrupCutW * 1.18, 0.022 * S],
        [L.plateHalfL * 0.82, 0.018 * S],
        [L.plateHalfL, -0.04 * S],
        [L.plateHalfL * 0.96, -L.upperPlateH * 0.68],
        [L.plateHalfL * 0.68, -L.upperPlateH * 0.94],
        [0, -L.upperPlateH],
        [-L.plateHalfL * 0.68, -L.upperPlateH * 0.94],
        [-L.plateHalfL * 0.96, -L.upperPlateH * 0.68]
    ];

    const linerPts = upperPts.map(([u, v]) => [u * 0.94, v * 0.94 - 0.008 * S]);

    const lamePts = [
        [-L.lameHalfL, 0.016 * S],
        [L.lameHalfL, 0.016 * S],
        [L.lameHalfL * 0.92, -L.lameH * 0.58],
        [L.lameHalfL * 0.58, -L.lameH * 0.92],
        [0, -L.lameH],
        [-L.lameHalfL * 0.58, -L.lameH * 0.92],
        [-L.lameHalfL * 0.92, -L.lameH * 0.58]
    ];

    const lameLinerPts = lamePts.map(([u, v]) => [u * 0.93, v * 0.92 - 0.005 * S]);

    // Shared small Lathe profiles for rivets and embossed lobe rosettes
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.94, L.rRivet * 0.48],
        [L.rRivet * 0.55, L.rRivet * 0.86], [0, L.rRivet]
    ], 8);

    const bossGeo = makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.92, L.rBoss * 0.28],
        [L.rBoss * 0.64, L.rBoss * 0.52], [L.rBoss * 0.36, L.rBoss * 0.64], [0, L.rBoss * 0.68]
    ], 12);

    const baseFlareRad = 0.11 + flareAmount * 0.34;
    const lameFlareRad = 0.05 + flareAmount * 0.18;

    // ---- 3. Twin Articulated Flanchard Assemblies (Left +X / Right -X) ----
    const sideOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Hinge trunnion knuckles & pins mounted on yoke at front/rear arches
        for (const [kIdx, zArch] of [L.yokeHalfL * 0.84, -L.yokeHalfL * 0.84].entries()) {
            const kTag = kIdx === 0 ? 'front' : 'rear';
            const knuckle = makeMesh(
                `hinge_knuckle_${side}_${kTag}`,
                makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.4),
                matTrim
            );
            knuckle.position.set(sgn * L.hingeX, L.hingeY, zArch);
            yokeGroup.add(knuckle);

            const pin = makeMesh(
                `hinge_pin_${side}_${kTag}`,
                new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 8),
                matIron
            );
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(sgn * L.hingeX, L.hingeY, zArch);
            yokeGroup.add(pin);
        }

        // Zeroed Rest Pose flank pivot
        const flanchardPivot = markNamedPart(mountPivotAtLocal(
            `flanchard_${side}_pivot`,
            animGroup,
            [sgn * L.hingeX, L.hingeY, 0],
            {
                role: 'armor_flap',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: side === 'l' ? [-8, 32] : [-32, 8] }
            }
        ));

        // Sink static barrel-hug cant + flareAmount preview into offset group
        const plateOffset = makeOffsetGroup(flanchardPivot, `flanchard_${side}_offset`, {
            rot: [0, 0, sgn * baseFlareRad],
            pos: [0, 0, 0]
        });
        sideOffsets[side] = plateOffset;

        // Main contoured steel flanchard plate
        const mainPlateGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(upperPts, L.plateThick, 0.006 * S, {
                axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
            }),
            0.12
        );
        const mainPlate = markNamedPart(makeMesh(`flanchard_plate_${side}`, mainPlateGeo, matSteel));
        mainPlate.position.set(sgn * 0.014 * S, -0.024 * S, 0);
        plateOffset.add(mainPlate);

        // Stepped inner quilted leather backing (zero coplanar overlap)
        const linerGeo = makeBeveledExtrude(linerPts, L.plateThick * 0.72, 0.004 * S, {
            axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
        });
        const innerLiner = makeMesh(`flanchard_liner_${side}`, linerGeo, matLiner);
        innerLiner.position.set(sgn * (0.014 * S - L.plateThick * 0.64), -0.024 * S, 0);
        plateOffset.add(innerLiner);

        // Rolled brass stirrup-cutout guard rim
        const cutoutRimPts = [
            [sgn * 0.026 * S, -0.004 * S, -L.stirrupCutW * 1.16],
            [sgn * 0.028 * S, -L.stirrupCutD * 0.72 - 0.020 * S, -L.stirrupCutW * 0.90],
            [sgn * 0.028 * S, -L.stirrupCutD - 0.022 * S, -L.stirrupCutW * 0.42],
            [sgn * 0.028 * S, -L.stirrupCutD - 0.022 * S, L.stirrupCutW * 0.42],
            [sgn * 0.028 * S, -L.stirrupCutD * 0.72 - 0.020 * S, L.stirrupCutW * 0.90],
            [sgn * 0.026 * S, -0.004 * S, L.stirrupCutW * 1.16]
        ];
        const cutoutRim = makeMesh(
            `stirrup_cutout_rim_${side}`,
            makeTaperedTube(cutoutRimPts, 0.013 * S, 16, 8, { profile: 'd_trim', aspect: 0.8, normalHint: [sgn, 0, 0] }),
            matTrim
        );
        plateOffset.add(cutoutRim);

        // Rolled brass lower perimeter border trim
        const lowerRimPts = [
            [sgn * 0.024 * S, -0.068 * S, -L.plateHalfL * 0.98],
            [sgn * 0.026 * S, -L.upperPlateH * 0.68 - 0.022 * S, -L.plateHalfL * 0.94],
            [sgn * 0.026 * S, -L.upperPlateH * 0.94 - 0.020 * S, -L.plateHalfL * 0.66],
            [sgn * 0.026 * S, -L.upperPlateH - 0.020 * S, 0],
            [sgn * 0.026 * S, -L.upperPlateH * 0.94 - 0.020 * S, L.plateHalfL * 0.66],
            [sgn * 0.026 * S, -L.upperPlateH * 0.68 - 0.022 * S, L.plateHalfL * 0.94],
            [sgn * 0.024 * S, -0.068 * S, L.plateHalfL * 0.98]
        ];
        const lowerRim = makeMesh(
            `flanchard_lower_rim_${side}`,
            makeTaperedTube(lowerRimPts, 0.012 * S, 20, 8, { profile: 'd_trim', aspect: 0.8, normalHint: [sgn, 0, 0] }),
            matTrim
        );
        plateOffset.add(lowerRim);

        // Two leather suspension straps & brass buckles joining plate to hinge trunnions
        for (const [sIdx, zStrap] of [L.yokeHalfL * 0.84, -L.yokeHalfL * 0.84].entries()) {
            const sTag = sIdx === 0 ? 'front' : 'rear';
            const strap = makeMesh(
                `suspension_strap_${side}_${sTag}`,
                makeRoundedBox(0.014 * S, 0.11 * S, 0.044 * S, 0.004 * S, 2, 2.4),
                matLeather
            );
            strap.position.set(sgn * 0.026 * S, -0.042 * S, zStrap);
            plateOffset.add(strap);

            const buckle = makeMesh(
                `suspension_buckle_${side}_${sTag}`,
                makeRoundedBox(0.018 * S, 0.036 * S, 0.054 * S, 0.006 * S, 2, 2.4),
                matTrim
            );
            buckle.position.set(sgn * 0.030 * S, -0.056 * S, zStrap);
            plateOffset.add(buckle);
        }

        // Chunky brass perimeter rivets
        const rivetCoords = [
            [-0.08 * S, -L.plateHalfL * 0.82],
            [-0.08 * S, L.plateHalfL * 0.82],
            [-L.upperPlateH * 0.65, -L.plateHalfL * 0.84],
            [-L.upperPlateH * 0.65, L.plateHalfL * 0.84],
            [-L.upperPlateH * 0.92, -L.plateHalfL * 0.45],
            [-L.upperPlateH * 0.92, L.plateHalfL * 0.45]
        ];
        for (const [rIdx, [ry, rz]] of rivetCoords.entries()) {
            const rivet = makeMesh(`flanchard_rivet_${side}_${rIdx + 1}`, rivetGeo, matTrim, false);
            rivet.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            rivet.position.set(sgn * (0.014 * S + L.plateThick * 0.48), ry, rz);
            plateOffset.add(rivet);
        }

        // Circular heraldic crest decal mounted cleanly below the stirrup cutout
        mountSurfaceDecal(
            `heraldry_crest_${side}`,
            mainPlate,
            matHeraldry,
            [0.145 * S, 0.145 * S],
            {
                face: sgn > 0 ? '+x' : '-x',
                shape: 'circle',
                surfaceOffset: 0.005 * S,
                offsetUV: [0, -0.068 * S],
                conformToSurface: 'auto',
                parent: plateOffset
            }
        );

        // Optional Gothic fluting ribs + lobe rosettes + localized glowing rune gems
        if (hasFlutingAndGear) {
            for (const [bIdx, zLobe] of [-L.plateHalfL * 0.56, L.plateHalfL * 0.56].entries()) {
                const bTag = bIdx === 0 ? 'rear' : 'front';
                const bossY = -L.upperPlateH * 0.54;
                const boss = makeMesh(`lobe_rosette_${side}_${bTag}`, bossGeo, matTrim);
                boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                boss.position.set(sgn * (0.014 * S + L.plateThick * 0.44), bossY, zLobe);
                plateOffset.add(boss);

                const gem = makeMesh(
                    `lobe_rune_gem_${side}_${bTag}`,
                    makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
                    matCore,
                    false
                );
                gem.scale.set(0.65, 1.0, 1.0);
                gem.position.set(sgn * (0.014 * S + L.plateThick * 0.44 + L.rBoss * 0.62), bossY, zLobe);
                plateOffset.add(gem);

                // Two gothic fluting ribs sweeping from each lobe rosette
                const ribPtsA = [
                    [sgn * 0.028 * S, bossY + 0.025 * S, zLobe],
                    [sgn * 0.032 * S, bossY + 0.095 * S, zLobe * 1.36]
                ];
                const ribPtsB = [
                    [sgn * 0.028 * S, bossY - 0.025 * S, zLobe],
                    [sgn * 0.032 * S, bossY - 0.105 * S, zLobe * 1.24]
                ];
                plateOffset.add(
                    makeMesh(`gothic_flute_${side}_${bTag}_a`, makeTaperedTube(ribPtsA, [0.011 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matSteel, false),
                    makeMesh(`gothic_flute_${side}_${bTag}_b`, makeTaperedTube(ribPtsB, [0.011 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matSteel, false)
                );
            }
        }

        // ---- 4. Optional Articulated Lower Skirt Lame (Structure Knob) ----
        if (hasLowerLames) {
            const lamePivot = markNamedPart(mountPivotAtLocal(
                `lame_${side}_pivot`,
                plateOffset,
                [sgn * 0.016 * S, -L.upperPlateH - 0.004 * S, 0],
                {
                    role: 'armor_lame',
                    kind: 'rigid_pivot',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: { z: side === 'l' ? [-10, 26] : [-26, 10] }
                }
            ));

            const lameOffset = makeOffsetGroup(lamePivot, `lame_${side}_offset`, {
                rot: [0, 0, sgn * lameFlareRad],
                pos: [0, 0, 0]
            });

            const lamePlateGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(lamePts, L.lameThick, 0.005 * S, {
                    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
                }),
                0.10
            );
            const lamePlate = markNamedPart(makeMesh(`flanchard_lame_${side}`, lamePlateGeo, matSteel));
            lamePlate.position.set(sgn * 0.010 * S, -0.014 * S, 0);
            lameOffset.add(lamePlate);

            const lameLiner = makeMesh(
                `flanchard_lame_liner_${side}`,
                makeBeveledExtrude(lameLinerPts, L.lameThick * 0.68, 0.003 * S, {
                    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
                }),
                matLeather
            );
            lameLiner.position.set(sgn * (0.010 * S - L.lameThick * 0.62), -0.014 * S, 0);
            lameOffset.add(lameLiner);

            // Lower lame rolled brass trim
            const lameTrimPts = [
                [sgn * 0.020 * S, -L.lameH * 0.58 - 0.014 * S, -L.lameHalfL * 0.90],
                [sgn * 0.022 * S, -L.lameH * 0.92 - 0.014 * S, -L.lameHalfL * 0.56],
                [sgn * 0.022 * S, -L.lameH - 0.014 * S, 0],
                [sgn * 0.022 * S, -L.lameH * 0.92 - 0.014 * S, L.lameHalfL * 0.56],
                [sgn * 0.020 * S, -L.lameH * 0.58 - 0.014 * S, L.lameHalfL * 0.90]
            ];
            lameOffset.add(makeMesh(
                `lame_brass_trim_${side}`,
                makeTaperedTube(lameTrimPts, 0.010 * S, 16, 8, { profile: 'd_trim', aspect: 0.8, normalHint: [sgn, 0, 0] }),
                matTrim
            ));

            // Articulating leather hinge straps + studs
            for (const [hIdx, zHinge] of [-L.lameHalfL * 0.58, L.lameHalfL * 0.58].entries()) {
                const hTag = hIdx === 0 ? 'rear' : 'front';
                const hingeStrap = makeMesh(
                    `lame_hinge_strap_${side}_${hTag}`,
                    makeRoundedBox(0.012 * S, 0.072 * S, 0.036 * S, 0.004 * S, 2, 2.4),
                    matLeather
                );
                hingeStrap.position.set(sgn * 0.018 * S, -0.014 * S, zHinge);
                lameOffset.add(hingeStrap);

                const lameRivet = makeMesh(`lame_rivet_${side}_${hTag}`, rivetGeo, matTrim, false);
                lameRivet.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                lameRivet.position.set(sgn * (0.010 * S + L.lameThick * 0.48), -L.lameH * 0.62, zHinge);
                lameOffset.add(lameRivet);
            }
        }

        // Side saddlebag accessory sockets mounted on moving plateOffset
        addSocket(
            `saddlebag_${side}`,
            plateOffset,
            [sgn * 0.042 * S, -0.20 * S, -0.20 * S],
            [0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0],
            { accepts: ['prop_small', 'pickup'] }
        );

        // Analytical collider parented to each articulated flank pivot
        addCollider({
            name: `col_flanchard_${side}`,
            type: 'box',
            parentNode: flanchardPivot,
            center: [sgn * 0.032 * S, -(L.upperPlateH + (hasLowerLames ? L.lameH : 0)) * 0.5, 0],
            halfExtents: [0.055 * S, (L.upperPlateH + (hasLowerLames ? L.lameH : 0)) * 0.52, L.plateHalfL],
            layer: 'equipment'
        });
    }

    // ---- 5. Hero Asymmetry: Left Cavalry Satchel & Right Ward Lantern ----
    if (hasFlutingAndGear) {
        // Left (+X) rear flank leather cavalry satchel (micro-tilted for handmade character)
        const pouchGroup = markNamedPart(makeGroup('cavalry_satchel_l'));
        pouchGroup.position.set(0.048 * S, -0.15 * S, -0.23 * S);
        pouchGroup.rotation.set(0.05, 0, 0.04);
        sideOffsets.l.add(pouchGroup);

        const pouchBody = makeMesh(
            'satchel_body_l',
            makeRoundedBox(0.058 * S, 0.125 * S, 0.145 * S, 0.016 * S, 2, 2.5),
            matLeather
        );
        const pouchFlap = makeMesh(
            'satchel_flap_l',
            makeRoundedBox(0.064 * S, 0.052 * S, 0.152 * S, 0.012 * S, 2, 2.5),
            matLeather
        );
        pouchFlap.position.set(0.005 * S, 0.042 * S, 0);

        const pouchClasp = makeMesh(
            'satchel_clasp_l',
            makeRoundedBox(0.016 * S, 0.036 * S, 0.032 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        pouchClasp.position.set(0.034 * S, 0.012 * S, 0);
        pouchGroup.add(pouchBody, pouchFlap, pouchClasp);

        // Right (-X) front flank brass ward lantern (compact localized night accent)
        const lanternGroup = markNamedPart(makeGroup('ward_lantern_r'));
        lanternGroup.position.set(-0.054 * S, -0.11 * S, 0.24 * S);
        sideOffsets.r.add(lanternGroup);

        const lanternBracket = makeMesh(
            'lantern_bracket_r',
            makeRoundedBox(0.048 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4),
            matIron
        );
        lanternBracket.position.set(0.018 * S, 0.048 * S, 0);

        const lanternCap = makeMesh(
            'lantern_cap_r',
            makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.030 * S, 0.018 * S], [0.012 * S, 0.034 * S], [0, 0.038 * S]
            ], 8),
            matTrim
        );
        lanternCap.position.set(-0.008 * S, 0.028 * S, 0);

        const lanternGlass = makeMesh(
            'lantern_glass_r',
            new THREE.CylinderGeometry(0.028 * S, 0.024 * S, 0.062 * S, 8),
            matGlass,
            false
        );
        lanternGlass.position.set(-0.008 * S, -0.003 * S, 0);

        const lanternFlame = makeMesh(
            'lantern_core_r',
            makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)),
            matCore,
            false
        );
        lanternFlame.position.set(-0.008 * S, -0.004 * S, 0);

        const lanternBase = makeMesh(
            'lantern_base_r',
            makeLatheProfile([
                [0, -0.024 * S], [0.016 * S, -0.016 * S], [0.032 * S, 0], [0, 0]
            ], 8),
            matTrim
        );
        lanternBase.position.set(-0.008 * S, -0.034 * S, 0);
        lanternGroup.add(lanternBracket, lanternCap, lanternGlass, lanternFlame, lanternBase);
    }

    // ---- 6. Mandatory Root Socket & Yoke Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_dorsal_yoke',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.05 * S, 0],
        halfExtents: [L.hingeX + 0.04 * S, 0.10 * S, L.yokeHalfL + 0.06 * S],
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