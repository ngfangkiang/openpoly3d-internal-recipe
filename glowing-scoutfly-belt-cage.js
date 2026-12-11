// Asset: glowing_scoutfly_belt_cage | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Articulated hunter belt-mounted scoutfly lantern cage with hinged dome lid & glowing firefly swarm
// Rig: hinge_mechanism (pack_sway_pivot -> lid_pivot + core_pivot) | Pivot: attach-point (locked)

export const meta = {
    id: 'glowing_scoutfly_belt_cage',
    name: 'Glowing Scoutfly Belt Cage',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_belt', 'hinged_lid', 'glowing_tracker'],
    sceneTags: ['belt_cage', 'lantern', 'scoutfly', 'wearable', 'hunter', 'fantasy', 'glowing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_scout', options: ['emerald_scout', 'amber_tracker', 'azure_elder'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        cageProfile: { type: 'select', group: 'proportion', default: 'lantern', options: ['compact', 'lantern', 'tall_beacon'] },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        hasSideVialAndCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Scout Lantern', values: { colorway: 'emerald_scout', fitClearance: 1.0, cageProfile: 'lantern', openAmount: 0.15, hasSideVialAndCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Cage', values: { colorway: 'emerald_scout', fitClearance: 0.9, cageProfile: 'compact', openAmount: 0.0, hasSideVialAndCharm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amber Beacon', values: { colorway: 'amber_tracker', fitClearance: 1.2, cageProfile: 'tall_beacon', openAmount: 0.65, hasSideVialAndCharm: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Elder Swarm', values: { colorway: 'azure_elder', fitClearance: 1.05, cageProfile: 'lantern', openAmount: 0.85, hasSideVialAndCharm: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Tracker Beacon', values: { colorway: 'amber_tracker', fitClearance: 1.1, cageProfile: 'tall_beacon', openAmount: 0.0, hasSideVialAndCharm: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hunter_field_satchel', 'tracking_compass_pouch', 'monster_bone_whistle', 'herbal_antidote_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_scout', 'amber_tracker', 'azure_elder'], 'emerald_scout');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const cageProfile = pick(options.cageProfile, ['compact', 'lantern', 'tall_beacon'], 'lantern');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const hasSideVialAndCharm = options.hasSideVialAndCharm !== undefined ? Boolean(options.hasSideVialAndCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, cageProfile, openAmount, hasSideVialAndCharm, nightMode, scale: S });

    const PALETTES = {
        emerald_scout: {
            brass: '#CFA04C', iron: '#434A54', leather: '#5C3A22', cloth: '#3B6E4C',
            glass: '#B8F2D0', glow: '#52FF7A', liquid: '#44D97B', bone: '#EAE0CC'
        },
        amber_tracker: {
            brass: '#B87A3E', iron: '#3A3532', leather: '#4C2D1B', cloth: '#9E3A3E',
            glass: '#FFE6B3', glow: '#FFAA2B', liquid: '#F28C28', bone: '#EDE2CE'
        },
        azure_elder: {
            brass: '#8A9AA8', iron: '#313945', leather: '#2E343D', cloth: '#2F5294',
            glass: '#AEEBFF', glow: '#00E5FF', liquid: '#26C6F7', bone: '#E4EAF0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_scout;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const profileMulH = cageProfile === 'compact' ? 0.82 : cageProfile === 'tall_beacon' ? 1.26 : 1.0;
    const profileMulR = cageProfile === 'compact' ? 0.94 : cageProfile === 'tall_beacon' ? 0.96 : 1.0;

    const L = strictLayout({
        S,
        fitClearance,
        frogW: 0.092 * S,
        frogH: 0.135 * S,
        frogD: 0.036 * S,
        mountOutZ: Math.max(0.056 * S, (clr.backClearZ || 0.04) * 0.55 * S * fitClearance),
        swayY: -0.058 * S,
        bailDropY: 0.072 * S,
        cageH: 0.215 * S * profileMulH,
        rCageBot: 0.068 * S * profileMulR,
        rCageMid: 0.084 * S * profileMulR,
        rCageTop: 0.070 * S * profileMulR,
        rGlass: 0.056 * S * profileMulR,
        rRib: 0.0068 * S,
        lidH: 0.058 * S,
        rVial: 0.020 * S,
        vialH: 0.082 * S,
        openAngleRad: openAmount * (Math.PI * 0.46)
    });

    const cageTopY = -L.bailDropY;
    const cageBotY = cageTopY - L.cageH;
    const cageMidY = (cageTopY + cageBotY) * 0.5;
    const bailSpanX = L.rCageTop + 0.024 * S;

    const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matIron = makeMat('mat_cage_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_belt_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_cloth_wrap', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_bone_charm', 'organic_skin', {
        color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCork = makeMat('mat_cork_stopper', 'wood_natural', {
        color: '#9C734B', roughness: 0.88, metalness: 0.01, microKind: 'cork'
    });
    const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquid = makeMat('mat_lure_liquid', 'emissive_core', {
        color: pal.liquid, roughness: 0.16, metalness: 0.08,
        emissive: pal.liquid, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.liquid, nightEmissiveIntensity: 0.95
    });
    const matGlow = makeMat('mat_scoutfly_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.06,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.65,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_scoutfly_halo', 'emissive_core', {
        color: pal.glow, roughness: 0.22, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.28 : 0.16, depthWrite: false,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.35, pulseAmpRange: [0.78, 1.22] });

    const matCrestDecal = makeCanvasDecal('mat_guild_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2A221B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C268';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#62FF8C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.20, cy - rOuter * 0.06);
        ctx.lineTo(cx, cy + rOuter * 0.56);
        ctx.lineTo(cx - rOuter * 0.20, cy - rOuter * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#E8C268';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.52, cy);
        ctx.lineTo(cx + rOuter * 0.52, cy);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('SCOUT', cx, cy + rOuter * 0.78, w * 0.66);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22, emissive: pal.glow, emissiveIntensity: nightMode ? 0.35 : 0.06, dayEmissive: pal.glow, dayEmissiveIntensity: 0.06, nightEmissive: pal.glow, nightEmissiveIntensity: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_scout;
        if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
        if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
        if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
        if (matByName.mat_cloth_wrap) matByName.mat_cloth_wrap.color.set(p.cloth);
        if (matByName.mat_bone_charm) matByName.mat_bone_charm.color.set(p.bone);
        if (matByName.mat_cage_glass) matByName.mat_cage_glass.color.set(p.glass);
        if (matByName.mat_lure_liquid) {
            matByName.mat_lure_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_lure_liquid, p.liquid, 0.22);
            setNightEmissive(matByName.mat_lure_liquid, p.liquid, 0.95);
        }
        if (matByName.mat_scoutfly_glow) {
            matByName.mat_scoutfly_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_scoutfly_glow, p.glow, 0.65);
            setNightEmissive(matByName.mat_scoutfly_glow, p.glow, 1.85);
        }
        if (matByName.mat_scoutfly_halo) {
            matByName.mat_scoutfly_halo.color.set(p.glow);
            setDayEmissive(matByName.mat_scoutfly_halo, p.glow, 0.45);
            setNightEmissive(matByName.mat_scoutfly_halo, p.glow, 1.25);
        }
    });

    // ---- 1. Belt Frog & Shackle Hanger (Static on animGroup, mounting face at z = 0) ----
    const beltBackPad = markNamedPart(makeMesh(
        'belt_frog_back',
        makeRoundedBox(L.frogW, L.frogH, 0.016 * S, 0.006 * S, 2, 2.4),
        matLeather
    ));
    beltBackPad.position.set(0, -0.012 * S, 0.008 * S);

    const beltFrontStrap = markNamedPart(makeMesh(
        'belt_frog_front',
        makeRoundedBox(L.frogW * 0.86, L.frogH * 0.88, 0.018 * S, 0.006 * S, 2, 2.4),
        matLeather
    ));
    beltFrontStrap.position.set(0, -0.014 * S, 0.032 * S);

    const beltTopArch = makeMesh(
        'belt_loop_arch',
        makeTaperedTube(
            [[0, 0.046 * S, 0.008 * S], [0, 0.068 * S, 0.020 * S], [0, 0.044 * S, 0.032 * S]],
            [0.036 * S, 0.036 * S, 0.036 * S],
            10, 8, { profile: 'strap', aspect: 0.24, normalHint: [0, 0, 1] }
        ),
        matLeather
    );

    const beltBucklePlate = markNamedPart(makeMesh(
        'belt_buckle_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frogW * 0.72, 0.062 * S, 0.014 * S, 0.005 * S, 2, 2.3)),
        matBrass
    ));
    beltBucklePlate.position.set(0, 0.004 * S, 0.042 * S);

    const beltKeeperBand = makeMesh(
        'belt_keeper_band',
        makeRoundedBox(L.frogW * 0.96, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.4),
        matCloth
    );
    beltKeeperBand.position.set(0, -0.056 * S, 0.022 * S);

    animGroup.add(beltBackPad, beltFrontStrap, beltTopArch, beltBucklePlate, beltKeeperBand);

    for (const [idx, sx] of [-1, 1].entries()) {
        const rivet = makeMesh(
            `belt_rivet_${idx === 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.004 * S], [0.004 * S, 0.008 * S], [0, 0.0085 * S]], lodSeg(10, 8)),
            matBrass
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sx * 0.024 * S, 0.022 * S, 0.047 * S);
        animGroup.add(rivet);
    }

    const hangerBridge = makeStrutBetween(
        'hanger_yoke_bridge',
        [0, L.swayY, 0.024 * S],
        [0, L.swayY, L.mountOutZ + 0.012 * S],
        [0.014 * S, 0.011 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(hangerBridge);

    const hangerPin = makeMesh(
        'hanger_swivel_pin',
        makeLatheProfile([[0, -0.026 * S], [0.010 * S, -0.026 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]], lodSeg(10, 8)),
        matBrass
    );
    hangerPin.rotation.z = Math.PI * 0.5;
    hangerPin.position.set(0, L.swayY, L.mountOutZ);
    animGroup.add(hangerPin);

    // ---- 2. Swinging Lantern Cage Pivot (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountOutZ], {
        role: 'lantern_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 18], z: [-14, 14] }
    }));

    const swivelEye = makeMesh(
        'cage_swivel_eye',
        makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.4),
        matBrass
    );
    swivelEye.position.set(0, -0.006 * S, 0);
    packSwayPivot.add(swivelEye);

    // Twin outer bail arms positioned strictly outside |x| >= rCageTop + 0.015*S so lid_pivot clears -95 deg
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.010 * S, -0.008 * S, 0],
            [sx * (bailSpanX * 0.72), -0.020 * S, 0],
            [sx * bailSpanX, -L.bailDropY * 0.56, 0],
            [sx * bailSpanX, cageTopY - 0.010 * S, 0],
            [sx * (L.rCageTop - 0.008 * S), cageTopY - 0.010 * S, 0]
        ];
        const bailArm = markNamedPart(makeMesh(
            `hanger_bail_arm_${tag}`,
            makeTaperedTube(armPts, [0.0085 * S, 0.0075 * S, 0.0072 * S, 0.0078 * S, 0.0085 * S], 14, 8),
            matIron
        ));
        const trunnionBoss = makeMesh(
            `cage_trunnion_boss_${tag}`,
            makeLatheProfile([[0, -0.012 * S], [0.013 * S, -0.012 * S], [0.014 * S, 0.008 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]], lodSeg(10, 8)),
            matBrass
        );
        trunnionBoss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        trunnionBoss.position.set(sx * (L.rCageTop + 0.010 * S), cageTopY - 0.010 * S, 0);
        packSwayPivot.add(bailArm, trunnionBoss);
    }

    // Heavy stepped bottom bowl + bottom finial
    const baseBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cageBotY - 0.044 * S],
        [0.012 * S, cageBotY - 0.042 * S],
        [0.022 * S, cageBotY - 0.026 * S],
        [L.rCageBot * 0.72, cageBotY - 0.022 * S],
        [L.rCageBot * 1.04, cageBotY - 0.008 * S],
        [L.rCageBot * 1.08, cageBotY + 0.008 * S],
        [L.rCageBot * 0.96, cageBotY + 0.018 * S],
        [0, cageBotY + 0.018 * S]
    ], lodSeg(16, 12)));
    const cageBaseBowl = markNamedPart(makeMesh('cage_base_bowl', baseBowlGeo, matBrass));
    packSwayPivot.add(cageBaseBowl);

    const lowerRingGeo = makeLatheProfile([
        [0, cageBotY + 0.004 * S],
        [L.rCageBot * 1.12, cageBotY + 0.004 * S],
        [L.rCageBot * 1.15, cageBotY + 0.012 * S],
        [L.rCageBot * 1.12, cageBotY + 0.022 * S],
        [L.rCageBot * 0.84, cageBotY + 0.022 * S],
        [0, cageBotY + 0.020 * S]
    ], lodSeg(16, 12));
    const cageLowerRing = makeMesh('cage_lower_ring', lowerRingGeo, matIron);
    packSwayPivot.add(cageLowerRing);

    // Upper collar rim
    const upperRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCageTop * 0.80, cageTopY - 0.022 * S],
        [L.rCageTop * 1.06, cageTopY - 0.022 * S],
        [L.rCageTop * 1.12, cageTopY - 0.010 * S],
        [L.rCageTop * 1.06, cageTopY + 0.002 * S],
        [L.rCageTop * 0.82, cageTopY + 0.002 * S],
        [L.rCageTop * 0.80, cageTopY - 0.022 * S]
    ], lodSeg(16, 12)));
    const cageUpperRing = markNamedPart(makeMesh('cage_upper_ring', upperRingGeo, matBrass));
    packSwayPivot.add(cageUpperRing);

    // Mid-height horizontal iron reinforcement band
    const midBandGeo = new THREE.TorusGeometry(L.rCageMid * 0.98, 0.0068 * S, 8, lodSeg(20, 14));
    midBandGeo.rotateX(Math.PI * 0.5);
    const cageMidBand = markNamedPart(makeMesh('cage_mid_band', midBandGeo, matIron));
    cageMidBand.position.set(0, cageMidY, 0);
    packSwayPivot.add(cageMidBand);

    // 6 Bowed vertical brass cage ribs + chunky mid-band rivets
    const ribCount = 6;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const ribPts = [
            [ca * L.rCageBot * 0.96, cageBotY + 0.008 * S, sa * L.rCageBot * 0.96],
            [ca * L.rCageMid * 0.99, cageMidY - L.cageH * 0.18, sa * L.rCageMid * 0.99],
            [ca * L.rCageMid * 1.02, cageMidY, sa * L.rCageMid * 1.02],
            [ca * L.rCageMid * 0.98, cageMidY + L.cageH * 0.18, sa * L.rCageMid * 0.98],
            [ca * L.rCageTop * 0.96, cageTopY - 0.006 * S, sa * L.rCageTop * 0.96]
        ];
        const rib = makeMesh(
            `cage_rib_${i}`,
            makeTaperedTube(ribPts, [L.rRib * 1.05, L.rRib, L.rRib * 1.15, L.rRib, L.rRib * 1.05], 14, 7),
            matBrass
        );
        const rivet = makeMesh(
            `cage_mid_rivet_${i}`,
            new THREE.SphereGeometry(0.0085 * S, 8, 6),
            matBrass
        );
        rivet.position.set(ca * (L.rCageMid * 1.04), cageMidY, sa * (L.rCageMid * 1.04));
        packSwayPivot.add(rib, rivet);
    }

    // Inner blown glass chamber (watertight closed FrontSide)
    const glassGeo = makeLatheProfile([
        [0, cageBotY + 0.016 * S],
        [L.rGlass * 0.92, cageBotY + 0.018 * S],
        [L.rGlass * 1.08, cageMidY],
        [L.rGlass * 0.94, cageTopY - 0.010 * S],
        [0, cageTopY - 0.008 * S]
    ], lodSeg(16, 12));
    const cageGlass = markNamedPart(makeMesh('cage_glass_chamber', glassGeo, matGlass, false));
    packSwayPivot.add(cageGlass);

    // Front brass guild badge plate + circular decal (front_34 focal point)
    const frontBadge = markNamedPart(makeMesh(
        'cage_front_badge',
        makeLatheProfile([[0, -0.006 * S], [0.028 * S, -0.006 * S], [0.028 * S, 0.005 * S], [0.024 * S, 0.008 * S], [0, 0.008 * S]], lodSeg(14, 10)),
        matBrass
    ));
    frontBadge.rotation.x = Math.PI * 0.5;
    frontBadge.position.set(0, cageBotY + 0.012 * S, L.rCageBot * 1.08);
    packSwayPivot.add(frontBadge);
    mountSurfaceDecal('cage_guild_decal', frontBadge, matCrestDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Rear leather hip bumper pad (back_34 detail so it cushions against hunter greaves)
    const rearBumper = markNamedPart(makeMesh(
        'cage_back_leather_pad',
        makeRoundedBox(0.072 * S, 0.088 * S, 0.018 * S, 0.007 * S, 2, 2.4),
        matLeather
    ));
    rearBumper.position.set(0, cageMidY, -(L.rCageMid * 0.98 + 0.004 * S));
    const rearStitchStrap = makeMesh(
        'cage_back_stitch_band',
        makeRoundedBox(0.080 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3),
        matCloth
    );
    rearStitchStrap.position.set(0, cageMidY, -(L.rCageMid * 0.98 + 0.004 * S));
    packSwayPivot.add(rearBumper, rearStitchStrap);

    // Front latch catch pin on upper rim
    const frontCatch = makeMesh(
        'cage_front_catch',
        makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.3),
        matIron
    );
    frontCatch.position.set(0, cageTopY - 0.012 * S, L.rCageTop * 1.08);
    packSwayPivot.add(frontCatch);

    // Rear hinge barrel on upper-rear rim
    const lidHingeZ = -L.rCageTop * 1.04;
    const hingeBarrel = makeMesh(
        'lid_hinge_barrel',
        makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], lodSeg(10, 8)),
        matIron
    );
    hingeBarrel.rotation.z = Math.PI * 0.5;
    hingeBarrel.position.set(0, cageTopY, lidHingeZ);
    packSwayPivot.add(hingeBarrel);

    // ---- 3. Hinged Domed Lantern Lid (lid_pivot -> lid_open_offset) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayPivot, [0, cageTopY, lidHingeZ], {
        role: 'lantern_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAngleRad, 0, 0] });
    const lidCenterZ = -lidHingeZ;

    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.002 * S],
        [L.rCageTop * 1.05, 0.002 * S],
        [L.rCageTop * 1.08, 0.012 * S],
        [L.rCageTop * 0.88, L.lidH * 0.55],
        [L.rCageTop * 0.46, L.lidH * 0.90],
        [L.rCageTop * 0.34, L.lidH],
        [0, L.lidH]
    ], lodSeg(16, 12)));
    const lidDome = markNamedPart(makeMesh('lid_dome_cap', lidDomeGeo, matBrass));
    lidDome.position.set(0, 0, lidCenterZ);

    const lidVentCollar = makeMesh(
        'lid_vent_collar',
        makeLatheProfile([
            [0, L.lidH - 0.004 * S],
            [0.026 * S, L.lidH - 0.004 * S],
            [0.028 * S, L.lidH + 0.014 * S],
            [0.016 * S, L.lidH + 0.022 * S],
            [0, L.lidH + 0.024 * S]
        ], lodSeg(12, 10)),
        matIron
    );
    lidVentCollar.position.set(0, 0, lidCenterZ);

    const lidTopRing = makeMesh(
        'lid_top_finial',
        new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, lodSeg(14, 10)),
        matBrass
    );
    lidTopRing.position.set(0, L.lidH + 0.032 * S, lidCenterZ);

    const lidFrontClasp = markNamedPart(makeMesh(
        'lid_front_clasp',
        makeRoundedBox(0.020 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.3),
        matBrass
    ));
    lidFrontClasp.position.set(0, -0.006 * S, lidCenterZ + L.rCageTop * 1.08);

    const lidHingeStrap = makeMesh(
        'lid_hinge_strap',
        makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, 2.3),
        matIron
    );
    lidHingeStrap.position.set(0, 0.006 * S, 0.010 * S);

    lidOffset.add(lidDome, lidVentCollar, lidTopRing, lidFrontClasp, lidHingeStrap);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const domeRib = makeMesh(
            `lid_dome_rib_${i}`,
            makeTaperedTube([
                [ca * L.rCageTop * 1.02, 0.008 * S, lidCenterZ + sa * L.rCageTop * 1.02],
                [ca * L.rCageTop * 0.72, L.lidH * 0.65, lidCenterZ + sa * L.rCageTop * 0.72],
                [ca * L.rCageTop * 0.30, L.lidH + 0.002 * S, lidCenterZ + sa * L.rCageTop * 0.30]
            ], [0.0058 * S, 0.0052 * S, 0.0048 * S], 10, 6),
            matIron
        );
        lidOffset.add(domeRib);
    }

    // ---- 4. Glowing Scoutfly Swarm Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, cageMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.6 }
    }));

    const lureCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 1));
    const coreShell = makeVolumetricShellPair('scoutfly_core', lureCoreGeo, matGlow, matHalo, {
        coreScale: 0.68, gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);

    const swarmCount = cageProfile === 'compact' ? 6 : cageProfile === 'tall_beacon' ? 9 : 7;
    for (let i = 0; i < swarmCount; i++) {
        const t = i / swarmCount;
        const ang = t * Math.PI * 4.0 + rand() * 0.6;
        const rad = (0.018 + (i % 3) * 0.011) * S;
        const yOff = ((t - 0.5) * L.cageH * 0.62) + (rand() - 0.5) * 0.012 * S;
        const rFly = (0.007 + (i % 2) * 0.0025) * S;
        const mote = makeMesh(
            `scoutfly_mote_${i}`,
            makeFaceted(new THREE.OctahedronGeometry(rFly, 0)),
            matGlow,
            false
        );
        mote.position.set(Math.cos(ang) * rad, yOff, Math.sin(ang) * rad);
        mote.rotation.set(rand() * 2, rand() * 2, rand() * 2);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }

    if (openAmount >= 0.35) {
        for (let k = 0; k < 2; k++) {
            const escMote = makeMesh(
                `scoutfly_escape_${k}`,
                makeFaceted(new THREE.OctahedronGeometry((0.0085 - k * 0.0015) * S, 0)),
                matGlow,
                false
            );
            escMote.position.set((k === 0 ? 0.018 : -0.020) * S, L.cageH * 0.56 + k * 0.036 * S, (0.022 + k * 0.018) * S);
            escMote.userData.allowFloat = true;
            corePivot.add(escMote);
        }
    }

    // ---- 5. Asymmetric Hunter Lure-Vial & Bone Charm (Structure Knob) ----
    if (hasSideVialAndCharm) {
        const vialGroup = makeOffsetGroup(packSwayPivot, 'side_lure_vial_offset', {
            rot: [0.04, 0, -0.08],
            pos: [L.rCageMid + L.rVial + 0.006 * S, cageMidY - 0.012 * S, 0.014 * S]
        });

        const vialGlass = markNamedPart(makeMesh(
            'lure_vial_glass',
            makeLatheProfile([
                [0, -L.vialH * 0.5],
                [L.rVial * 0.92, -L.vialH * 0.48],
                [L.rVial, -L.vialH * 0.25],
                [L.rVial, L.vialH * 0.28],
                [L.rVial * 0.58, L.vialH * 0.42],
                [L.rVial * 0.64, L.vialH * 0.50],
                [0, L.vialH * 0.50]
            ], lodSeg(12, 10)),
            matGlass,
            false
        ));
        const vialLiquid = makeMesh(
            'lure_vial_liquid',
            makeLatheProfile([
                [0, -L.vialH * 0.44],
                [L.rVial * 0.80, -L.vialH * 0.42],
                [L.rVial * 0.84, L.vialH * 0.12],
                [0, L.vialH * 0.12]
            ], lodSeg(10, 8)),
            matLiquid,
            false
        );
        const vialCork = makeMesh(
            'lure_vial_cork',
            makeLatheProfile([
                [0, L.vialH * 0.40],
                [L.rVial * 0.48, L.vialH * 0.40],
                [L.rVial * 0.56, L.vialH * 0.62],
                [0, L.vialH * 0.63]
            ], lodSeg(10, 8)),
            matCork
        );
        vialGroup.add(vialGlass, vialLiquid, vialCork);

        for (const [idx, yOff] of [-0.020 * S, 0.016 * S].entries()) {
            const strap = makeMesh(
                `vial_holster_strap_${idx}`,
                new THREE.TorusGeometry(L.rVial * 1.06, 0.0048 * S, 6, lodSeg(14, 10)),
                matLeather
            );
            strap.rotation.x = Math.PI * 0.5;
            strap.position.set(0, yOff, 0);
            vialGroup.add(strap);
        }
        makeStrutBetween(
            'vial_mount_bridge',
            [L.rCageMid * 0.86, cageMidY - 0.010 * S, 0.010 * S],
            [L.rCageMid + L.rVial + 0.002 * S, cageMidY - 0.010 * S, 0.014 * S],
            0.007 * S,
            matLeather,
            { embed: 0.010 * S, radialSeg: 6, parent: packSwayPivot }
        );

        // Right-side (-X) braided cord + carved monster bone talisman
        const charmAnchorX = -(L.rCageMid * 0.96);
        const charmCord = makeMesh(
            'charm_cord',
            makeTaperedTube([
                [charmAnchorX, cageMidY + 0.006 * S, 0.008 * S],
                [charmAnchorX - 0.016 * S, cageMidY - 0.032 * S, 0.012 * S],
                [charmAnchorX - 0.020 * S, cageMidY - 0.064 * S, 0.010 * S]
            ], [0.0042 * S, 0.0036 * S, 0.0038 * S], 10, 6),
            matCloth
        );
        const charmBead = makeMesh(
            'charm_brass_bead',
            new THREE.SphereGeometry(0.0095 * S, 8, 6),
            matBrass
        );
        charmBead.position.set(charmAnchorX - 0.018 * S, cageMidY - 0.048 * S, 0.011 * S);

        const charmTalon = markNamedPart(makeMesh(
            'charm_bone_talon',
            makeTaperedTube([
                [charmAnchorX - 0.020 * S, cageMidY - 0.056 * S, 0.010 * S],
                [charmAnchorX - 0.026 * S, cageMidY - 0.086 * S, 0.018 * S],
                [charmAnchorX - 0.016 * S, cageMidY - 0.114 * S, 0.030 * S]
            ], [0.011 * S, 0.008 * S, 0.0025 * S], 10, 8),
            matBone
        ));
        packSwayPivot.add(charmCord, charmBead, charmTalon);
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('vfx_swarm', corePivot, [0, L.cageH * 0.48, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_belt_frog', type: 'box', parentNode: animGroup,
        center: [0, -0.012 * S, 0.024 * S], halfExtents: [L.frogW * 0.54, L.frogH * 0.54, 0.026 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cage_body', type: 'capsule', parentNode: packSwayPivot,
        center: [0, cageMidY, 0], radius: L.rCageMid * (hasSideVialAndCharm ? 1.24 : 1.08), height: L.cageH * 1.12,
        axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_cage_lid', type: 'box', parentNode: lidOffset,
        center: [0, L.lidH * 0.5, lidCenterZ], halfExtents: [L.rCageTop * 1.04, L.lidH * 0.55, L.rCageTop * 1.04],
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