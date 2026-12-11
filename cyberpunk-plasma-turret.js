// Asset: cyberpunk_plasma_turret | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot)
// Proportions: vinyl_chibi miniature cyberpunk defense turret with 360-deg sweep clearance

export const meta = {
    id: 'cyberpunk_plasma_turret',
    name: 'Cyberpunk Plasma Defense Turret',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['defense_turret', 'rotary_machinery', 'cyber_neon'],
    sceneTags: ['cyberpunk', 'turret', 'defense', 'tower', 'neon', 'sci-fi', 'plasma', 'rts'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'neo_tokyo',
            options: ['neo_tokyo', 'arasaka_crimson', 'hazard_chrome']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Twin Plasma',
            values: { colorway: 'neo_tokyo', accentColor: '', barrelCount: 2, hasArmorShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single Railgun',
            values: { colorway: 'hazard_chrome', accentColor: '', barrelCount: 1, hasArmorShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Crimson Tri-Cannon',
            values: { colorway: 'arasaka_crimson', accentColor: '', barrelCount: 3, hasArmorShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Overdrive',
            values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', barrelCount: 2, hasArmorShield: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Tri-Rail Silhouette',
            values: { colorway: 'hazard_chrome', accentColor: '#FF3B6B', barrelCount: 3, hasArmorShield: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'cyberpunk_neon_kiosk',
        'cyberpunk_holo_billboard',
        'cyberpunk_street_barricade',
        'cyberpunk_drone_dock'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo', 'arasaka_crimson', 'hazard_chrome'], 'neo_tokyo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_tokyo: {
            armor: '#2D3A4E',
            trim: '#242A34',
            plinth: '#2A2F38',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            neon: '#00E5FF',
            amber: '#FF9E2C'
        },
        arasaka_crimson: {
            armor: '#9E2A38',
            trim: '#1E222A',
            plinth: '#262930',
            metal: '#C4CED8',
            brass: '#D9A84E',
            neon: '#FF3B6B',
            amber: '#FF9E2C'
        },
        hazard_chrome: {
            armor: '#D99B26',
            trim: '#282E36',
            plinth: '#2C3038',
            metal: '#CFD8E2',
            brass: '#8E99A6',
            neon: '#38F29C',
            amber: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
    const neonHex = resolveHex(accentColor, pal.neon);

    const plinthH = 0.24 * S;
    const collarH = 0.14 * S;
    const shaftH = 0.92 * S;
    const shaftBotY = plinthH + collarH - 0.02 * S;
    const shaftTopY = shaftBotY + shaftH;
    const slewH = 0.16 * S;
    const yawPivotY = shaftTopY + slewH - 0.02 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.12 * S,
        plinthH,
        rCollar: 0.84 * S,
        collarH,
        shaftBotW: 1.16 * S,
        shaftBotD: 1.16 * S,
        shaftH,
        shaftTaper: 0.86,
        shaftBotY,
        shaftTopY,
        slewH,
        yawPivotY,
        bustleW: 0.98 * S,
        bustleH: 0.44 * S,
        bustleD: 1.06 * S,
        bustleTopLocalY: 0.48 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.14 * S,
        trunnionHalfW: 0.36 * S,
        recoilLocalZ: 0.34 * S,
        recoilStroke: 0.18 * S,
        barrelLen: 1.04 * S,
        rBarrel: (barrelCount === 1 ? 0.088 : barrelCount === 2 ? 0.064 : 0.052) * S,
        rCore: 0.16 * S,
        rDrum: 0.17 * S,
        rLens: 0.085 * S
    });

    const matPlinth = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.16,
        hdrMetalness: 0.32,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.36,
        hdrMetalness: 0.64,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_turret_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matDrum = makeMat('mat_turret_drum', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.38,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matNeon = makeMat('mat_turret_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matAmber = makeMat('mat_turret_amber', 'emissive_core', {
        color: pal.amber,
        roughness: 0.14,
        metalness: 0.08,
        emissive: pal.amber,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.amber,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.amber,
        nightEmissiveIntensity: 1.45
    });

    registerMaterialEffect(matNeon, { pulseHz: 0.85, pulseAmpRange: [0.88, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_drum) matByName.mat_turret_drum.color.set(p.trim);
        if (matByName.mat_turret_metal) matByName.mat_turret_metal.color.set(p.metal);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.metal);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_neon) {
            matByName.mat_turret_neon.color.set(nHex);
            setDayEmissive(matByName.mat_turret_neon, nHex, 0.42);
            setNightEmissive(matByName.mat_turret_neon, nHex, 1.75);
        }
    });

    const baseGroup = makeGroup('turret_base_group');
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.032 * S, {
        axis: 'y',
        cornerRadius: 0.06 * S,
        bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('turret_oct_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);

    const collarPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        collarPts.push([Math.cos(a) * L.rCollar, Math.sin(a) * L.rCollar]);
    }
    const collarGeo = makeBeveledExtrude(collarPts, L.collarH, 0.022 * S, {
        axis: 'y',
        cornerRadius: 0.04 * S,
        bevelSegments: 2
    });
    const collarMesh = markNamedPart(makeMesh('turret_base_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
    baseGroup.add(collarMesh);

    const footPadGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.30 * S, 0.022 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rFoot = L.rPlinth - 0.22 * S;
        const fx = Math.cos(ang) * rFoot;
        const fz = Math.sin(ang) * rFoot;
        const foot = makeMesh(`turret_outrigger_foot_${i + 1}`, footPadGeo, matArmor);
        foot.position.set(fx, L.plinthH + 0.04 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(foot);

        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx * 1.04, L.plinthH + 0.095 * S, fz * 1.04);
        baseGroup.add(bolt);

        makeStrutBetween(
            `turret_outrigger_strut_${i + 1}`,
            [fx * 0.92, L.plinthH + 0.07 * S, fz * 0.92],
            [Math.cos(ang) * 0.54 * S, L.shaftBotY + 0.32 * S, Math.sin(ang) * 0.54 * S],
            [0.055 * S, 0.045 * S],
            matMetal,
            { embed: 0.03 * S, radialSeg: 8, parent: baseGroup }
        );
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.shaftBotW, L.shaftH, L.shaftBotD, 0.055 * S,
        { segments: 2, smoothness: 2.35, taper: L.shaftTaper, taperAnchor: 'bottom' }
    ));
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const trimBandGeo = makeRoundedBox(
        L.shaftBotW * 0.94, 0.075 * S, L.shaftBotD * 0.94, 0.018 * S, 2, 2.5
    );
    const midBand = makeMesh('turret_shaft_trim_band', trimBandGeo, matTrim);
    midBand.position.set(0, L.shaftBotY + L.shaftH * 0.78, 0);
    animGroup.add(midBand);
    trimBandGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.46 * S, 0.50 * S, 0.11 * S, 0.055 * S, 0.052 * S, 0.014 * S);
    const hatchMesh = markNamedPart(makeMesh('turret_front_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.018 * S, [0, -0.05 * S, 0], animGroup);

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_ui', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#121822',
            primaryColor: '#2B3A4E',
            accentColor: neonHex
        });
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(w * 0.12, h * 0.14, w * 0.76, h * 0.24);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.12, h * 0.14, w * 0.76, h * 0.24);
        ctx2d.fillStyle = neonHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SEC-09', w * 0.5, h * 0.30, w * 0.68);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.16, h * 0.76, w * 0.68, h * 0.08);
    }, {
        width: 512,
        height: 512,
        transparent: false,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('turret_hatch_panel_decal', hatchMesh, matHatchDecal, [0.32 * S, 0.36 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.052 * S,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const louverGeo = makeRecessedPanel(0.52 * S, 0.46 * S, 0.10 * S, 0.05 * S, 0.048 * S, 0.012 * S, { upAxis: '-z' });
    const rearLouver = markNamedPart(makeMesh('turret_rear_cooling_bay', louverGeo, matTrim));
    mountOnBounds(rearLouver, shaftMesh, '-z', 0.018 * S, [0, -0.02 * S, 0], animGroup);

    const finGeo = makeRoundedBox(0.40 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, L.shaftBotY + 0.28 * S + f * 0.095 * S, -(L.shaftBotD * 0.48 + 0.045 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const transBox = markNamedPart(makeMesh(
        'turret_power_transformer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.38 * S, 0.028 * S, 2, 2.4)),
        matTrim
    ));
    transBox.position.set(-0.74 * S, L.plinthH + 0.20 * S, -0.04 * S);
    baseGroup.add(transBox);

    const conduitGeo = makeTaperedTube(
        [
            [-0.72 * S, L.plinthH + 0.38 * S, -0.04 * S],
            [-0.72 * S, L.plinthH + 0.54 * S, -0.04 * S],
            [-0.50 * S, L.plinthH + 0.56 * S, -0.04 * S]
        ],
        [0.038 * S, 0.036 * S, 0.038 * S],
        10,
        8
    );
    baseGroup.add(makeMesh('turret_power_conduit', conduitGeo, matMetal));
    conduitGeo.dispose();

    const junctionBox = makeMesh(
        'turret_side_junction_box',
        makeRoundedBox(0.22 * S, 0.30 * S, 0.26 * S, 0.022 * S, 2, 2.4),
        matTrim
    );
    junctionBox.position.set(0.73 * S, L.plinthH + 0.14 * S, 0.12 * S);
    baseGroup.add(junctionBox);

    const baseBeacon = makeMesh(
        'turret_base_hazard_beacon',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.042 * S, 0.085 * S], [0, 0.095 * S]], 12),
        matAmber,
        false
    );
    baseBeacon.position.set(0.73 * S, L.plinthH + 0.28 * S, 0.12 * S);
    baseGroup.add(baseBeacon);

    const slewStaticGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.54 * S, 0.06 * S], [0.48 * S, 0.09 * S], [0.48 * S, L.slewH], [0, L.slewH]
    ], 20);
    const slewStatic = markNamedPart(makeMesh('turret_slew_pedestal_ring', slewStaticGeo, matTrim));
    slewStatic.position.set(0, L.shaftTopY - 0.02 * S, 0);
    animGroup.add(slewStatic);
    slewStaticGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRotGeo = makeLatheProfile([
        [0, -0.03 * S], [0.50 * S, -0.03 * S], [0.52 * S, 0.03 * S], [0.50 * S, 0.08 * S], [0, 0.08 * S]
    ], 20);
    turretYawPivot.add(makeMesh('turret_slew_bearing_ring', slewRotGeo, matSlew));
    slewRotGeo.dispose();

    const bustleMain = markNamedPart(makeMesh(
        'turret_head_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bustleW, L.bustleH, L.bustleD, 0.055 * S, {
            segments: 2,
            smoothness: 2.35,
            taper: 0.90,
            taperAnchor: 'bottom'
        })),
        matArmor
    ));
    bustleMain.position.set(0, L.bustleH * 0.5 + 0.04 * S, -0.14 * S);
    turretYawPivot.add(bustleMain);

    const roofCap = makeMesh(
        'turret_head_roof_cap',
        makeRoundedBox(L.bustleW * 0.80, 0.075 * S, L.bustleD * 0.72, 0.022 * S, 2, 2.4),
        matTrim
    );
    roofCap.position.set(0, L.bustleTopLocalY, -0.22 * S);
    turretYawPivot.add(roofCap);

    const matRoofDecal = makeCanvasDecal('mat_turret_roof_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: '#161C26',
            primaryColor: '#36465C',
            accentColor: neonHex
        });
    }, {
        width: 512,
        height: 512,
        transparent: false,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('turret_roof_cyber_plate', roofCap, matRoofDecal, [0.46 * S, 0.42 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.30 * S, -0.64 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rCore * 0.75, -0.15 * S], [L.rCore, -0.06 * S],
        [L.rCore, 0.06 * S], [L.rCore * 0.75, 0.15 * S], [0, 0.15 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('turret_plasma_core', coreGeo, matNeon, false)));
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.17 * S], [L.rCore * 1.18, -0.17 * S], [L.rCore * 1.24, 0],
        [L.rCore * 1.18, 0.17 * S], [0, 0.17 * S]
    ], 16);
    const coreGlass = makeMesh('turret_core_containment', domeGeo, matGlass, false);
    coreGlass.position.set(0, 0.30 * S, -0.64 * S);
    turretYawPivot.add(coreGlass);
    domeGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, 0], [L.rCore * 1.28, 0], [L.rCore * 1.28, 0.045 * S], [0, 0.045 * S]], 14);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`turret_core_cap_${sy > 0 ? 'top' : 'bot'}`, coreCapGeo, matBrass);
        cap.position.set(0, 0.30 * S + sy * 0.17 * S - 0.022 * S, -0.64 * S);
        turretYawPivot.add(cap);
    }
    coreCapGeo.dispose();

    const cheekShape = [
        [-0.22 * S, 0], [0.24 * S, 0], [0.20 * S, 0.46 * S], [-0.14 * S, 0.48 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.12 * S, 0.018 * S, {
        axis: 'x',
        cornerRadius: 0.03 * S,
        bevelSegments: 2
    }));
    const capTrunnionGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matTrim));
        cheek.position.set(sgn * L.trunnionHalfW, 0.08 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, capTrunnionGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.055 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capTrunnionGeo.dispose();

    const sensorPod = markNamedPart(makeMesh(
        'turret_sensor_pod_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.42 * S, 0.03 * S, 2, 2.4)),
        matArmor
    ));
    sensorPod.position.set(L.bustleW * 0.5 + 0.10 * S, 0.34 * S, -0.06 * S);
    turretYawPivot.add(sensorPod);

    const lensBezel = makeMesh(
        'turret_optic_bezel',
        makeLatheProfile([[0, 0], [L.rLens * 1.25, 0], [L.rLens * 1.25, 0.05 * S], [0, 0.05 * S]], 14),
        matMetal
    );
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(L.bustleW * 0.5 + 0.10 * S, 0.35 * S, 0.14 * S);
    turretYawPivot.add(lensBezel);

    const lensCore = makeMesh('turret_optic_lens', new THREE.SphereGeometry(L.rLens, 12, 10), matNeon, false);
    lensCore.scale.set(1, 1, 0.55);
    lensCore.position.set(L.bustleW * 0.5 + 0.10 * S, 0.35 * S, 0.185 * S);
    turretYawPivot.add(lensCore);

    const antennaGeo = makeTaperedTube(
        [
            [L.bustleW * 0.5 + 0.14 * S, 0.46 * S, -0.18 * S],
            [L.bustleW * 0.5 + 0.20 * S, 0.78 * S, -0.26 * S],
            [L.bustleW * 0.5 + 0.24 * S, 1.04 * S, -0.34 * S]
        ],
        [0.026 * S, 0.018 * S, 0.010 * S],
        8,
        8
    );
    turretYawPivot.add(markNamedPart(makeMesh('turret_comms_antenna', antennaGeo, matMetal)));
    antennaGeo.dispose();

    const antTip = makeMesh('turret_antenna_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matAmber, false);
    antTip.position.set(L.bustleW * 0.5 + 0.24 * S, 1.05 * S, -0.34 * S);
    turretYawPivot.add(antTip);

    const drumGeo = makeLatheProfile([
        [0, -0.16 * S], [L.rDrum * 0.88, -0.16 * S], [L.rDrum, -0.11 * S],
        [L.rDrum, 0.11 * S], [L.rDrum * 0.88, 0.16 * S], [0, 0.16 * S]
    ], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_capacitor_drum_r', drumGeo, matDrum));
    ammoDrum.position.set(-(L.bustleW * 0.5 + 0.13 * S), 0.28 * S, -0.12 * S);
    turretYawPivot.add(ammoDrum);
    drumGeo.dispose();

    const feedChute = makeMesh(
        'turret_feed_chute_r',
        makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.5),
        matBrass
    );
    feedChute.position.set(-(L.bustleW * 0.5 - 0.01 * S), 0.30 * S, -0.10 * S);
    turretYawPivot.add(feedChute);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal(
        'barrel_pitch_pivot',
        turretYawPivot,
        [0, L.trunnionLocalY, L.trunnionLocalZ],
        {
            role: 'barrel_pitch',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-35, 8] }
        }
    ));

    const mantlet = markNamedPart(makeMesh(
        'turret_breech_mantlet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.52 * S, 0.042 * S, 2, 2.4)),
        matArmor
    ));
    mantlet.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(mantlet);

    const topRail = makeMesh(
        'turret_mantlet_rail',
        makeRoundedBox(0.24 * S, 0.055 * S, 0.36 * S, 0.012 * S, 1, 2.5),
        matTrim
    );
    topRail.position.set(0, 0.19 * S, 0.08 * S);
    barrelPitchPivot.add(topRail);

    if (hasArmorShield) {
        const shieldPts = [
            [-0.12 * S, -0.22 * S], [0.16 * S, -0.20 * S],
            [0.20 * S, 0.16 * S], [0.06 * S, 0.24 * S], [-0.14 * S, 0.18 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.058 * S, 0.014 * S, {
            axis: 'z',
            cornerRadius: 0.025 * S,
            bevelSegments: 2
        }));
        const stripGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.024 * S, 0.006 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shield = markNamedPart(makeMesh(`turret_ballistic_shield_${tag}`, shieldGeo, matArmor));
            shield.position.set(sgn * 0.35 * S, 0.01 * S, 0.30 * S);
            shield.rotation.y = -sgn * 0.28;
            barrelPitchPivot.add(shield);

            const strip = makeMesh(`turret_shield_neon_${tag}`, stripGeo, matNeon, false);
            strip.position.set(sgn * 0.37 * S, 0.01 * S, 0.335 * S);
            strip.rotation.y = -sgn * 0.28;
            barrelPitchPivot.add(strip);
        }
        shieldGeo.dispose();
        stripGeo.dispose();

        const browVisor = markNamedPart(makeMesh(
            'turret_mantlet_brow_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.07 * S, 0.32 * S, 0.02 * S, 2, 2.4)),
            matTrim
        ));
        browVisor.position.set(0, 0.21 * S, 0.26 * S);
        browVisor.rotation.x = 0.18;
        barrelPitchPivot.add(browVisor);
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal(
        'recoil_pivot',
        barrelPitchPivot,
        [0, 0, L.recoilLocalZ],
        {
            role: 'barrel_recoil',
            kind: 'prismatic_slide',
            order: 'XYZ',
            axes: ['z'],
            limitsMeters: { z: [-L.recoilStroke, 0] }
        }
    ));

    const barrelOffsets = [];
    if (barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (barrelCount === 2) {
        barrelOffsets.push([-0.115 * S, 0], [0.115 * S, 0]);
    } else {
        const rCluster = 0.105 * S;
        for (let b = 0; b < 3; b++) {
            const a = Math.PI * 0.5 + (b * 2 * Math.PI) / 3;
            barrelOffsets.push([Math.cos(a) * rCluster, Math.sin(a) * rCluster]);
        }
    }

    const barrelTubeGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rBarrel * 1.18, -0.10 * S], [L.rBarrel * 1.18, 0.26 * S],
        [L.rBarrel * 0.92, 0.28 * S], [L.rBarrel * 0.92, L.barrelLen - 0.16 * S],
        [L.rBarrel * 1.24, L.barrelLen - 0.14 * S], [L.rBarrel * 1.24, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelTubeGeo.rotateX(Math.PI * 0.5);

    const railGlowGeo = makeRoundedBox(0.022 * S, 0.026 * S, L.barrelLen * 0.62, 0.006 * S, 1, 2.6);
    for (let i = 0; i < barrelOffsets.length; i++) {
        const [bx, by] = barrelOffsets[i];
        const barrel = markNamedPart(makeMesh(`turret_plasma_barrel_${i + 1}`, barrelTubeGeo, matMetal));
        barrel.position.set(bx, by, 0);
        recoilPivot.add(barrel);

        const railGlow = makeMesh(`turret_barrel_coil_${i + 1}`, railGlowGeo, matNeon, false);
        railGlow.position.set(bx, by + L.rBarrel * 0.98, L.barrelLen * 0.46);
        recoilPivot.add(railGlow);
    }
    barrelTubeGeo.dispose();
    railGlowGeo.dispose();

    const clampW = (barrelCount === 1 ? 0.24 : barrelCount === 2 ? 0.38 : 0.34) * S;
    const clampH = (barrelCount === 3 ? 0.34 : 0.20) * S;
    const clampGeo = makeRoundedBox(clampW, clampH, 0.095 * S, 0.022 * S, 2, 2.4);
    for (const [idx, zPos] of [0.22 * S, 0.62 * S].entries()) {
        const clampMesh = makeMesh(`turret_barrel_clamp_${idx + 1}`, clampGeo, matTrim);
        clampMesh.position.set(0, 0, zPos);
        recoilPivot.add(clampMesh);
    }
    clampGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('roof_mount', turretYawPivot, [0, L.bustleTopLocalY + 0.04 * S, -0.22 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.05 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_turret_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_turret_shaft', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}