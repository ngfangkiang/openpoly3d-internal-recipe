// Asset: mine_ventilation_duct | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2m mine ventilation duct with recessed turbine bay, hinged inspection hatch, damper lever, and toggleable booster motor.
export const meta = {
    id: 'mine_ventilation_duct',
    name: 'Mine Ventilation Duct',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'airflow_blower', 'industrial_pipe'],
    sceneTags: ['mining', 'cave', 'ventilation', 'duct', 'industrial', 'modular', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_ochre', 'weathered_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ductHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.15 },
        ductRadius: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.58, step: 0.05 },
        hasBoosterFan: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Booster Duct',
            values: { colorway: 'galvanized_steel', accentColor: '', ductHeight: 1.55, ductRadius: 0.48, hasBoosterFan: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Tunnel Duct',
            values: { colorway: 'galvanized_steel', accentColor: '', ductHeight: 1.25, ductRadius: 0.38, hasBoosterFan: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High Ochre Open Hatch',
            values: { colorway: 'hazard_ochre', accentColor: '', ductHeight: 1.95, ductRadius: 0.58, hasBoosterFan: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Strobe Active',
            values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', ductHeight: 1.70, ductRadius: 0.48, hasBoosterFan: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Copper Conduit Service',
            values: { colorway: 'weathered_copper', accentColor: '#00E5FF', ductHeight: 1.40, ductRadius: 0.53, hasBoosterFan: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['mine_tunnel_timber_arch', 'mining_ore_cart_track', 'cave_electric_lantern_post', 'mine_elevator_hoist_cage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_ochre', 'weathered_copper'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ductHeight = clamp(options.ductHeight, 1.25, 1.95, 1.55);
    const ductRadius = clamp(options.ductRadius, 0.38, 0.58, 0.48);
    const hasBoosterFan = options.hasBoosterFan !== undefined ? Boolean(options.hasBoosterFan) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, ductHeight, ductRadius, hasBoosterFan, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            duct: '#7C8794',
            frame: '#3A424C',
            hazard: '#E5A823',
            brass: '#D4A24C',
            rubber: '#282D34',
            glow: '#FF9E2C'
        },
        hazard_ochre: {
            duct: '#C98A2C',
            frame: '#343A42',
            hazard: '#2C3138',
            brass: '#D8AD58',
            rubber: '#252930',
            glow: '#FF6B2B'
        },
        weathered_copper: {
            duct: '#8B5E46',
            frame: '#3B3635',
            hazard: '#4C7A6B',
            brass: '#D9A74A',
            rubber: '#2B2827',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
    const rDuctVal = ductRadius;
    const ductCenterYVal = Math.max(ductHeight - rDuctVal - 0.12, rDuctVal + 0.36);

    const L = strictLayout({
        spanX: 2.0,
        halfSpanX: 1.0,
        rDuct: rDuctVal,
        rFlange: rDuctVal + 0.075,
        rRib: rDuctVal + 0.028,
        flangeThick: 0.075,
        ductCenterY: ductCenterYVal,
        totalH: ductCenterYVal + rDuctVal + 0.24,
        cradleX: 0.64,
        footH: 0.075,
        footW: 0.22,
        footD: rDuctVal * 1.92,
        housingW: 0.56,
        housingH: Math.min(0.54, rDuctVal * 1.06),
        housingD: 0.24,
        housingCenterZ: rDuctVal + 0.07,
        housingFrontZ: rDuctVal + 0.19,
        doorThick: 0.044,
        rHub: 0.075,
        rMotor: 0.145,
        motorLen: 0.34,
        rGauge: 0.082,
        rBeacon: 0.068,
        hasBoosterFan: hasBoosterFan ? 1 : 0
    });

    const matDuct = makeMat('mat_vent_duct', 'primary_surface', {
        color: pal.duct,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matFrame = makeMat('mat_vent_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.62,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matHazard = makeMat('mat_vent_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.50,
        metalness: 0.08,
        weathering: 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_vent_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vent_glass', 'glass_clear', {
        color: '#9ED8F6',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDoorDecal = makeCanvasDecal('mat_vent_door_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(10, 10, w - 20, 46);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 10);
            ctx.lineTo(sx + 18, 10);
            ctx.lineTo(sx + 4, 56);
            ctx.lineTo(sx - 14, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA6B2';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VENT-04', w * 0.5, 118, w - 36);
        ctx.fillStyle = '#E5A823';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('AIRFLOW ACTIVE', w * 0.5, 158, w - 36);
        ctx.fillStyle = '#C2CBD4';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('LOCK OUT BEFORE SERVICE', w * 0.5, 206, w - 36);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08 });

    const matFlowDecal = makeCanvasDecal('mat_vent_flow_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A823';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E5A823';
        ctx.beginPath();
        ctx.moveTo(42, h * 0.5 - 18);
        ctx.lineTo(w - 92, h * 0.5 - 18);
        ctx.lineTo(w - 92, h * 0.5 - 38);
        ctx.lineTo(w - 34, h * 0.5);
        ctx.lineTo(w - 92, h * 0.5 + 38);
        ctx.lineTo(w - 92, h * 0.5 + 18);
        ctx.lineTo(42, h * 0.5 + 18);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#F3EFE4';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#333A42';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.18);
        ctx.stroke();
        ctx.strokeStyle = '#282E36';
        ctx.lineWidth = 4;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.62, cy + Math.sin(ang) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#22272E';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('kPa', cx, cy + rad * 0.56, w * 0.5);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.6) * rad * 0.68, cy + Math.sin(-0.6) * rad * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#22272E';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.05, clipCircle: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFF0C2', nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_duct) matByName.mat_vent_duct.color.set(p.duct);
        if (matByName.mat_vent_frame) matByName.mat_vent_frame.color.set(p.frame);
        if (matByName.mat_vent_hazard) matByName.mat_vent_hazard.color.set(p.hazard);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_rubber) matByName.mat_vent_rubber.color.set(p.rubber);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.30);
            setNightEmissive(matByName.mat_vent_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Locked Cylindrical Duct Barrel with Flanged Mating Ends
    const barrelPairs = [
        [0, -L.halfSpanX],
        [L.rFlange, -L.halfSpanX],
        [L.rFlange, -L.halfSpanX + L.flangeThick],
        [L.rDuct, -L.halfSpanX + L.flangeThick + 0.012],
        [L.rDuct, -0.44],
        [L.rRib, -0.42],
        [L.rRib, -0.37],
        [L.rDuct, -0.35],
        [L.rDuct, 0.35],
        [L.rRib, 0.37],
        [L.rRib, 0.42],
        [L.rDuct, 0.44],
        [L.rDuct, L.halfSpanX - L.flangeThick - 0.012],
        [L.rFlange, L.halfSpanX - L.flangeThick],
        [L.rFlange, L.halfSpanX],
        [0, L.halfSpanX]
    ];
    const barrelGeo = makeLatheProfile(barrelPairs, lodSeg(24, 14), null, 38);
    const ductBarrel = markNamedPart(makeMesh('vent_duct_barrel', barrelGeo, matDuct));
    ductBarrel.position.set(0, L.ductCenterY, 0);
    ductBarrel.rotation.z = -Math.PI * 0.5;
    animGroup.add(ductBarrel);
    barrelGeo.dispose();

    // Dark recessed end-cap rubber gaskets (inset 4mm from mating planes to prevent inter-tile Z-fighting)
    const gasketGeo = makeLatheProfile([
        [0, -0.012], [L.rDuct * 0.86, -0.012], [L.rDuct * 0.86, 0.012], [0, 0.012]
    ], lodSeg(20, 12), null, 35);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const gasket = makeMesh(`duct_end_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(sgn * (L.halfSpanX - 0.008), L.ductCenterY, 0);
        gasket.rotation.z = -Math.PI * 0.5;
        animGroup.add(gasket);
    }
    gasketGeo.dispose();

    // End Flange Clamping Bolts (strictly inboard of x = ±1.000m)
    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.042, 6);
    const boltRingR = L.rDuct + 0.042;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const boltX = sgn * (L.halfSpanX - L.flangeThick - 0.012);
        for (let bi = 0; bi < 8; bi++) {
            const ang = (bi / 8) * Math.PI * 2 + Math.PI * 0.125;
            const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(boltX, L.ductCenterY + Math.sin(ang) * boltRingR, Math.cos(ang) * boltRingR);
            bolt.rotation.z = Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Heavy Structural Steel A-Frame Floor Cradles (grounded at y = 0.000)
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012, 2, smooth));
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, L.rDuct * 1.52, 0.014, 2, smooth));
    const clampBandGeo = new THREE.TorusGeometry(L.rDuct + 0.016, 0.022, 8, lodSeg(24, 14));
    const anchorGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.036, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const cx = sgn * L.cradleX;

        const foot = markNamedPart(makeMesh(`cradle_foot_${tag}`, footGeo, matFrame));
        foot.position.set(cx, L.footH * 0.5, 0);
        animGroup.add(foot);

        for (const zSgn of [-1, 1]) {
            const legBot = [cx, L.footH - 0.01, zSgn * (L.footD * 0.38)];
            const legTop = [cx, L.ductCenterY - L.rDuct * 0.72, zSgn * (L.rDuct * 0.58)];
            makeStrutBetween(`cradle_leg_${tag}_${zSgn > 0 ? 'f' : 'b'}`, legBot, legTop, [0.044, 0.038], matFrame, { embed: 0.02, radialSeg: 8, parent: animGroup });

            const anchor = makeMesh(`foot_anchor_${tag}_${zSgn > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            anchor.position.set(cx, L.footH + 0.012, zSgn * (L.footD * 0.42));
            animGroup.add(anchor);
        }

        const saddle = markNamedPart(makeMesh(`cradle_saddle_${tag}`, saddleGeo, matFrame));
        saddle.position.set(cx, L.ductCenterY - L.rDuct * 0.86, 0);
        animGroup.add(saddle);

        const clampBand = makeMesh(`cradle_clamp_band_${tag}`, clampBandGeo, matHazard);
        clampBand.position.set(cx, L.ductCenterY, 0);
        clampBand.rotation.y = Math.PI * 0.5;
        animGroup.add(clampBand);
    }
    footGeo.dispose();
    saddleGeo.dispose();
    clampBandGeo.dispose();
    anchorGeo.dispose();

    // Longitudinal Base Tie-Beams & Cross-Braces
    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleX * 2 + 0.04, 0.068, 0.068, 0.010, 1, smooth));
    for (const zSgn of [-1, 1]) {
        const tieBeam = markNamedPart(makeMesh(`base_tie_beam_${zSgn > 0 ? 'f' : 'b'}`, tieBeamGeo, matFrame));
        tieBeam.position.set(0, L.footH + 0.08, zSgn * (L.footD * 0.35));
        animGroup.add(tieBeam);
    }
    tieBeamGeo.dispose();

    makeStrutBetween('base_cross_brace_1', [-L.cradleX, L.footH + 0.08, L.footD * 0.34], [L.cradleX, L.footH + 0.08, -L.footD * 0.34], 0.024, matFrame, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('base_cross_brace_2', [-L.cradleX, L.footH + 0.08, -L.footD * 0.34], [L.cradleX, L.footH + 0.08, L.footD * 0.34], 0.024, matFrame, { embed: 0.02, radialSeg: 6, parent: animGroup });

    // 3. Front Recessed Inspection Chamber + Internal Spinning Axial Fan Rotor
    const housingGeo = makeRecessedPanel(L.housingW, L.housingH, L.housingD, 0.062, 0.18, 0.012);
    const inspectionHousing = markNamedPart(makeMesh('vent_inspection_housing', housingGeo, matFrame));
    inspectionHousing.position.set(0, L.ductCenterY, L.housingCenterZ);
    inspectionHousing.userData.aoOccluder = false;
    animGroup.add(inspectionHousing);
    housingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', animGroup, [0, L.ductCenterY, L.housingFrontZ - 0.10], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 95, spinAxis: 'z' }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.04], [L.rHub, -0.04], [L.rHub * 0.92, 0.02], [L.rHub * 0.45, 0.055], [0, 0.062]
    ], lodSeg(14, 10), null, 35);
    const rotorHub = makeMesh('fan_rotor_hub', hubGeo, matBrass);
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorPivot.add(rotorHub);
    hubGeo.dispose();

    const bladeLen = Math.min(L.housingW, L.housingH) * 0.36;
    const bladeGeo = makeBeveledExtrude([
        [-0.022, 0], [0.022, 0], [0.042, bladeLen], [-0.032, bladeLen]
    ], 0.014, 0.004, { axis: 'z', cornerRadius: 0.006 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`fan_blade_${i + 1}`, bladeGeo, matHazard);
        blade.position.set(0, L.rHub * 0.72, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 4. Hinged Inspection Hatch Door (door_l_pivot) + Surface Stencil Decal
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.housingW * 0.5 + 0.032, L.ductCenterY, L.housingFrontZ + 0.008], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const leafW = L.housingW - 0.064;
    const leafH = L.housingH - 0.064;
    const doorLeaf = markNamedPart(makeMesh('inspection_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, smooth)), matDuct));
    doorLeaf.position.set(leafW * 0.5, 0, L.doorThick * 0.5);
    doorOff.add(doorLeaf);

    const doorRimGeo = makeRoundedBox(leafW - 0.04, 0.032, 0.016, 0.006, 1, smooth);
    for (const ySgn of [-1, 1]) {
        const rib = makeMesh(`door_stiffener_${ySgn > 0 ? 'top' : 'bot'}`, doorRimGeo, matFrame);
        rib.position.set(leafW * 0.5, ySgn * (leafH * 0.38), L.doorThick + 0.006);
        doorOff.add(rib);
    }
    doorRimGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.064, 8);
    for (const ySgn of [-1, 1]) {
        const hinge = makeMesh(`door_hinge_barrel_${ySgn > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        hinge.position.set(0, ySgn * (leafH * 0.30), L.doorThick * 0.45);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const latchBody = makeMesh('door_latch_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.12, 0.048, 0.008, 1, smooth)), matBrass);
    latchBody.position.set(leafW - 0.048, 0, L.doorThick + 0.022);
    doorOff.add(latchBody);

    mountSurfaceDecal('door_hazard_stencil', doorLeaf, matDoorDecal, [leafW * 0.66, leafH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.018, 0], conformToSurface: 'auto', parent: doorOff
    });

    // 5. Right-Side Damper Control Quadrant & Lever (lever_pivot)
    const quadrantX = 0.46;
    const quadrantZ = L.rDuct * 0.88;
    const quadrantGeo = makeBeveledExtrude([
        [-0.07, -0.07], [0.07, -0.07], [0.09, 0.02], [0.05, 0.09], [-0.05, 0.09], [-0.09, 0.02]
    ], 0.045, 0.008, { axis: 'z', cornerRadius: 0.012 });
    const damperQuadrant = markNamedPart(makeMesh('damper_quadrant_plate', quadrantGeo, matBrass));
    damperQuadrant.position.set(quadrantX, L.ductCenterY + 0.04, quadrantZ);
    animGroup.add(damperQuadrant);
    quadrantGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [quadrantX, L.ductCenterY + 0.04, quadrantZ + 0.032], {
        role: 'damper_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-55, 55] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, (openAmount - 0.5) * 1.2] });

    const leverArm = makeMesh('damper_lever_arm', makeRoundedBox(0.028, 0.22, 0.024, 0.006, 1, smooth), matFrame);
    leverArm.position.set(0, 0.095, 0.012);
    leverOff.add(leverArm);

    const leverKnob = makeMesh('damper_lever_knob', makeLatheProfile([
        [0, 0], [0.024, 0.008], [0.030, 0.034], [0.024, 0.060], [0, 0.068]
    ], 12), matHazard);
    leverKnob.position.set(0, 0.195, 0.012);
    leverOff.add(leverKnob);

    // 6. Top-Down Polish: Overhead Lifting Lugs & Airflow Direction Placard
    const lugGeo = makeBeveledExtrude([
        [-0.075, 0], [0.075, 0], [0.052, 0.11], [-0.052, 0.11]
    ], 0.032, 0.006, {
        axis: 'z', cornerRadius: 0.010,
        holes: [[[-0.022, 0.042], [0.022, 0.042], [0.022, 0.082], [-0.022, 0.082]]]
    });
    for (const sgn of [-1, 1]) {
        const lug = markNamedPart(makeMesh(`top_lifting_lug_${sgn < 0 ? 'l' : 'r'}`, lugGeo, matFrame));
        lug.position.set(sgn * 0.54, L.ductCenterY + L.rDuct - 0.015, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const topPlacard = markNamedPart(makeMesh('top_airflow_placard', makeRoundedBox(0.36, 0.026, 0.18, 0.006, 1, smooth), matFrame));
    topPlacard.position.set(0, L.ductCenterY + L.rDuct + 0.012, 0);
    animGroup.add(topPlacard);

    mountSurfaceDecal('top_airflow_arrow', topPlacard, matFlowDecal, [0.32, 0.14], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    // 7. Back-3/4 Polish: Rear Bypass Manifold Pipe & Circular Brass Pressure Gauge
    const bypassPts = [
        [-0.38, L.ductCenterY + 0.06, -L.rDuct + 0.02],
        [-0.38, L.ductCenterY + 0.06, -L.rDuct - 0.14],
        [0.0, L.ductCenterY + 0.12, -L.rDuct - 0.18],
        [0.38, L.ductCenterY + 0.06, -L.rDuct - 0.14],
        [0.38, L.ductCenterY + 0.06, -L.rDuct + 0.02]
    ];
    const bypassPipe = markNamedPart(makeMesh('rear_bypass_manifold', makeTaperedTube(bypassPts, 0.036, 18, 10), matBrass));
    animGroup.add(bypassPipe);

    const bossGeo = new THREE.CylinderGeometry(0.068, 0.074, 0.055, 10);
    for (const sgn of [-1, 1]) {
        const boss = makeMesh(`rear_manifold_boss_${sgn < 0 ? 'l' : 'r'}`, bossGeo, matFrame);
        boss.position.set(sgn * 0.38, L.ductCenterY + 0.06, -L.rDuct - 0.015);
        boss.rotation.x = Math.PI * 0.5;
        animGroup.add(boss);
    }
    bossGeo.dispose();

    const gaugeBase = makeMesh('rear_gauge_stem', makeRoundedBox(0.048, 0.048, 0.09, 0.008, 1, smooth), matBrass);
    gaugeBase.position.set(-0.18, L.ductCenterY - 0.12, -L.rDuct - 0.035);
    animGroup.add(gaugeBase);

    const gaugeGeo = makeLatheProfile([
        [0, -0.032], [L.rGauge, -0.032], [L.rGauge, 0.032], [0, 0.032]
    ], lodSeg(18, 12), null, 35);
    const gaugeBody = markNamedPart(makeMesh('rear_pressure_gauge', gaugeGeo, matBrass));
    gaugeBody.position.set(-0.18, L.ductCenterY - 0.12, -L.rDuct - 0.095);
    gaugeBody.rotation.x = Math.PI * 0.5;
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('rear_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 8. Toggleable Booster Motor Assembly, Belt Shroud, Conduit & Hazard Strobe Beacon
    if (hasBoosterFan) {
        const shelfX = -0.44;
        const shelfY = L.ductCenterY + L.rDuct * 0.58;
        const shelfZ = -L.rDuct * 0.72;

        const motorShelf = markNamedPart(makeMesh('booster_motor_shelf', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.048, 0.28, 0.010, 1, smooth)), matFrame));
        motorShelf.position.set(shelfX, shelfY, shelfZ);
        animGroup.add(motorShelf);

        makeStrutBetween('motor_shelf_gusset_l', [shelfX - 0.14, shelfY - 0.01, shelfZ - 0.08], [shelfX - 0.14, L.ductCenterY, -L.rDuct * 0.85], 0.022, matFrame, { embed: 0.018, radialSeg: 6, parent: animGroup });
        makeStrutBetween('motor_shelf_gusset_r', [shelfX + 0.14, shelfY - 0.01, shelfZ - 0.08], [shelfX + 0.14, L.ductCenterY, -L.rDuct * 0.85], 0.022, matFrame, { embed: 0.018, radialSeg: 6, parent: animGroup });

        const motorGeo = makeLatheProfile([
            [0, -L.motorLen * 0.5],
            [L.rMotor * 0.86, -L.motorLen * 0.5],
            [L.rMotor, -L.motorLen * 0.38],
            [L.rMotor, L.motorLen * 0.38],
            [L.rMotor * 0.82, L.motorLen * 0.5],
            [0, L.motorLen * 0.5]
        ], lodSeg(18, 12), null, 38);
        const motorBody = markNamedPart(makeMesh('booster_drive_motor', motorGeo, matHazard));
        motorBody.position.set(shelfX, shelfY + L.rMotor + 0.018, shelfZ);
        motorBody.rotation.z = -Math.PI * 0.5;
        animGroup.add(motorBody);
        motorGeo.dispose();

        const finGeo = new THREE.TorusGeometry(L.rMotor + 0.008, 0.010, 6, 16);
        for (let fi = -2; fi <= 2; fi++) {
            const fin = makeMesh(`motor_cooling_fin_${fi + 3}`, finGeo, matFrame);
            fin.position.set(shelfX + fi * 0.048, shelfY + L.rMotor + 0.018, shelfZ);
            fin.rotation.y = Math.PI * 0.5;
            animGroup.add(fin);
        }
        finGeo.dispose();

        const beltGuardGeo = makeBeveledExtrude([
            [-0.07, -0.06], [0.07, -0.06], [0.055, 0.24], [-0.055, 0.24]
        ], 0.075, 0.010, { axis: 'x', cornerRadius: 0.018 });
        const beltGuard = markNamedPart(makeMesh('booster_belt_guard', beltGuardGeo, matFrame));
        beltGuard.position.set(shelfX + L.motorLen * 0.5 + 0.02, shelfY + 0.04, shelfZ + 0.14);
        beltGuard.rotation.x = 0.65;
        animGroup.add(beltGuard);
        beltGuardGeo.dispose();

        const junctionBox = markNamedPart(makeMesh('booster_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.09, 0.010, 1, smooth)), matFrame));
        junctionBox.position.set(-L.cradleX, L.ductCenterY - L.rDuct * 0.32, L.rDuct * 0.72);
        animGroup.add(junctionBox);

        const statusLed = makeMesh('junction_status_led', new THREE.SphereGeometry(0.018, 10, 8), matGlow, false);
        statusLed.position.set(-L.cradleX, L.ductCenterY - L.rDuct * 0.30, L.rDuct * 0.72 + 0.046);
        animGroup.add(statusLed);

        const conduitPts = [
            [-L.cradleX, L.ductCenterY - L.rDuct * 0.32, L.rDuct * 0.70],
            [-L.cradleX - 0.05, L.ductCenterY + 0.02, L.rDuct * 0.45],
            [shelfX - 0.12, shelfY + 0.08, shelfZ + 0.06]
        ];
        const conduit = makeMesh('booster_power_conduit', makeTaperedTube(conduitPts, 0.016, 14, 8), matRubber);
        animGroup.add(conduit);

        // Top-Right Warning Strobe Beacon
        const beaconX = 0.42;
        const beaconY = L.ductCenterY + L.rDuct + 0.01;
        const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', makeLatheProfile([
            [0, -0.02], [L.rBeacon * 1.18, -0.02], [L.rBeacon * 1.12, 0.032], [L.rBeacon * 0.94, 0.045], [0, 0.045]
        ], 14), matFrame));
        beaconBase.position.set(beaconX, beaconY, 0);
        animGroup.add(beaconBase);

        const beaconCore = makeMesh('hazard_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.42, L.rBeacon * 0.48, 0.075, 10), matGlow, false);
        beaconCore.position.set(beaconX, beaconY + 0.082, 0);
        animGroup.add(beaconCore);

        const beaconDomeGeo = makeLatheProfile([
            [L.rBeacon * 0.86, 0.038],
            [L.rBeacon * 0.86, 0.105],
            [L.rBeacon * 0.62, 0.145],
            [0, 0.158]
        ], 16, null, 45);
        const beaconDome = markNamedPart(makeMesh('hazard_beacon_dome', beaconDomeGeo, matGlass, false));
        beaconDome.position.set(beaconX, beaconY, 0);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const cageRing = makeMesh('hazard_beacon_cage', new THREE.TorusGeometry(L.rBeacon * 0.96, 0.008, 6, 14), matBrass);
        cageRing.position.set(beaconX, beaconY + 0.095, 0);
        cageRing.rotation.x = Math.PI * 0.5;
        animGroup.add(cageRing);
    }

    // 9. Standard Sockets & Colliders
    addSocket('snap_left', animGroup, [-L.halfSpanX, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [L.halfSpanX, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('top_stack', animGroup, [0, L.ductCenterY + L.rDuct + 0.025, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([ductBarrel, inspectionHousing], { name: 'col_duct_barrel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_duct_module_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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