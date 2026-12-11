// Asset: honey_extractor_drum | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Centrifugal stainless honey extractor with spinning honeycomb basket, hinged lids, flywheel crank, optional motor & catch bucket.

export const meta = {
    id: 'honey_extractor_drum',
    name: 'Honey Extractor Drum',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hinged_lid'],
    sceneTags: ['honey', 'extractor', 'drum', 'apiary', 'centrifuge', 'factory', 'machinery', 'food_processing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stainless_amber', options: ['stainless_amber', 'copper_heritage', 'apiary_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasElectricMotor: { type: 'boolean', group: 'structure', default: true },
        hasCatchBucket: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Motorized 4-Frame Extractor',
            values: { colorway: 'stainless_amber', accentColor: '', frameCount: 4, hasElectricMotor: true, hasCatchBucket: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Manual 3-Frame',
            values: { colorway: 'apiary_enamel', accentColor: '', frameCount: 3, hasElectricMotor: false, hasCatchBucket: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 6-Frame Harvest Rig',
            values: { colorway: 'copper_heritage', accentColor: '', frameCount: 6, hasElectricMotor: true, hasCatchBucket: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Processing Active',
            values: { colorway: 'stainless_amber', accentColor: '#FF9E2C', frameCount: 4, hasElectricMotor: true, hasCatchBucket: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artisan Manual + Bucket',
            values: { colorway: 'copper_heritage', accentColor: '#00E5FF', frameCount: 5, hasElectricMotor: false, hasCatchBucket: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['honey_settling_tank', 'uncapping_wax_table', 'beehive_langstroth_stack', 'stainless_bottling_filler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stainless_amber', 'copper_heritage', 'apiary_enamel'], 'stainless_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameCount = clampInt(options.frameCount, 3, 6, 4);
    const hasElectricMotor = options.hasElectricMotor !== undefined ? Boolean(options.hasElectricMotor) : true;
    const hasCatchBucket = options.hasCatchBucket !== undefined ? Boolean(options.hasCatchBucket) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameCount, hasElectricMotor, hasCatchBucket, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        stainless_amber: {
            drum: '#C6D0DA',
            castIron: '#3A414A',
            brass: '#D4A24C',
            wood: '#9C6B3F',
            honey: '#E89B1C',
            wax: '#F2C14E',
            rubber: '#262A30',
            glow: '#FF9E2C'
        },
        copper_heritage: {
            drum: '#C98356',
            castIron: '#32373F',
            brass: '#E2B45A',
            wood: '#7A4E29',
            honey: '#DF8A14',
            wax: '#F0BC42',
            rubber: '#24272D',
            glow: '#FFAE38'
        },
        apiary_enamel: {
            drum: '#D8B24A',
            castIron: '#2F463C',
            brass: '#C8CFD8',
            wood: '#9E6E42',
            honey: '#E59418',
            wax: '#F5CA5C',
            rubber: '#252A2E',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stainless_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frameCount,
        legH: 0.34 * S,
        rDrum: 0.38 * S,
        drumH: 0.72 * S,
        drumBotY: 0.34 * S,
        drumTopY: 1.06 * S,
        rBasket: 0.315 * S,
        basketH: 0.50 * S,
        rotorY: 0.72 * S,
        gearboxY: 1.15 * S,
        crankX: 0.44 * S,
        rFlywheel: 0.165 * S,
        rFoot: 0.048 * S,
        legSpreadR: 0.44 * S,
        rSpout: 0.036 * S,
        rBucket: 0.155 * S,
        bucketH: 0.27 * S,
        gateY: 0.42 * S,
        dialCapDia: 0.11 * S
    });

    const segDrum = lodSeg(28, 16);
    const segSmall = lodSeg(14, 8);
    const smoothVal = roleProfile.smoothness || 2.4;

    const matDrum = makeMat('mat_extractor_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCast = makeMat('mat_extractor_cast', 'secondary_trim', {
        color: pal.castIron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_extractor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_extractor_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matHoney = makeMat('mat_extractor_honey', 'organic_skin', {
        color: pal.honey, roughness: 0.12, metalness: 0.08,
        emissive: pal.honey, emissiveIntensity: nightMode ? 0.22 : 0.04,
        dayEmissive: pal.honey, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.honey, nightEmissiveIntensity: 0.22
    });
    const matBasketY = makeMat('mat_rotor_basket', 'metal_hardware', {
        color: '#C8D3DE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matFrameWoodY = makeMat('mat_frame_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matHoneycombY = makeMat('mat_honeycomb_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.34, metalness: 0.04, aoAxis: 'radial_y',
        emissive: pal.honey, emissiveIntensity: nightMode ? 0.18 : 0.03,
        dayEmissive: pal.honey, dayEmissiveIntensity: 0.03,
        nightEmissive: pal.honey, nightEmissiveIntensity: 0.18
    });
    const matFlywheelX = makeMat('mat_crank_flywheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matHandleWoodX = makeMat('mat_crank_handle', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_status_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRpmDial = makeCanvasDecal('mat_rpm_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            ctx2d.strokeStyle = i >= 6 ? '#FF6B4A' : '#E8EEF4';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.38, cy + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + h * 0.26, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matNameplate = makeCanvasDecal('mat_drum_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('APIARY 304', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HONEY EXTRACTOR', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stainless_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_extractor_drum) matByName.mat_extractor_drum.color.set(p.drum);
        if (matByName.mat_extractor_cast) matByName.mat_extractor_cast.color.set(p.castIron);
        if (matByName.mat_extractor_brass) matByName.mat_extractor_brass.color.set(p.brass);
        if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
        if (matByName.mat_crank_handle) matByName.mat_crank_handle.color.set(p.wood);
        if (matByName.mat_crank_flywheel) matByName.mat_crank_flywheel.color.set(p.brass);
        if (matByName.mat_extractor_honey) {
            matByName.mat_extractor_honey.color.set(p.honey);
            setDayEmissive(matByName.mat_extractor_honey, p.honey, 0.04);
            setNightEmissive(matByName.mat_extractor_honey, p.honey, 0.22);
        }
        if (matByName.mat_honeycomb_wax) {
            matByName.mat_honeycomb_wax.color.set(p.wax);
            setDayEmissive(matByName.mat_honeycomb_wax, p.honey, 0.03);
            setNightEmissive(matByName.mat_honeycomb_wax, p.honey, 0.18);
        }
        if (matByName.mat_status_beacon) {
            matByName.mat_status_beacon.color.set(g);
            setDayEmissive(matByName.mat_status_beacon, g, 0.28);
            setNightEmissive(matByName.mat_status_beacon, g, 1.55);
        }
        if (matByName.mat_rpm_dial_decal) {
            setDayEmissive(matByName.mat_rpm_dial_decal, g, 0.18);
            setNightEmissive(matByName.mat_rpm_dial_decal, g, 1.15);
        }
    });

    // 1. Primary Watertight Hollow Stainless Drum (Conical Floor + Rolled Lip + Swage Ribs)
    const drumProfile = [
        [0, L.drumBotY - 0.03 * S],
        [L.rDrum * 0.94, L.drumBotY + 0.02 * S],
        [L.rDrum, L.drumBotY + 0.055 * S],
        [L.rDrum, L.drumBotY + 0.14 * S],
        [L.rDrum + 0.014 * S, L.drumBotY + 0.165 * S],
        [L.rDrum, L.drumBotY + 0.19 * S],
        [L.rDrum, L.drumTopY - 0.16 * S],
        [L.rDrum + 0.014 * S, L.drumTopY - 0.135 * S],
        [L.rDrum, L.drumTopY - 0.11 * S],
        [L.rDrum, L.drumTopY - 0.024 * S],
        [L.rDrum + 0.022 * S, L.drumTopY - 0.008 * S],
        [L.rDrum + 0.018 * S, L.drumTopY + 0.012 * S],
        [L.rDrum - 0.016 * S, L.drumTopY + 0.012 * S],
        [L.rDrum - 0.022 * S, L.drumTopY - 0.016 * S],
        [L.rDrum - 0.022 * S, L.drumBotY + 0.095 * S],
        [0, L.drumBotY + 0.045 * S]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, segDrum));
    const drumMesh = markNamedPart(makeMesh('extractor_drum_body', drumGeo, matDrum));
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // Inner Golden Honey Pool + Bottom Pivot Bearing Boss
    const poolGeo = makeLatheProfile([
        [0, L.drumBotY + 0.052 * S],
        [L.rDrum - 0.030 * S, L.drumBotY + 0.098 * S],
        [L.rDrum - 0.030 * S, L.drumBotY + 0.148 * S],
        [L.rDrum - 0.042 * S, L.drumBotY + 0.155 * S],
        [0, L.drumBotY + 0.152 * S]
    ], segDrum);
    animGroup.add(markNamedPart(makeMesh('extractor_honey_pool', poolGeo, matHoney)));
    poolGeo.dispose();

    const lowerBearingGeo = makeLatheProfile([
        [0, L.drumBotY + 0.042 * S],
        [0.055 * S, L.drumBotY + 0.042 * S],
        [0.050 * S, L.drumBotY + 0.175 * S],
        [0.032 * S, L.drumBotY + 0.195 * S],
        [0, L.drumBotY + 0.195 * S]
    ], segSmall);
    animGroup.add(makeMesh('extractor_lower_bearing', lowerBearingGeo, matBrass));
    lowerBearingGeo.dispose();

    // 2. Tripod Support Stand (3 Legs at 60°, 180°, 300° leaving +Z clear for Honey Gate)
    const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.026 * S],
        [L.rFoot * 0.72, 0.044 * S],
        [0, 0.044 * S]
    ], segSmall);
    const bracketGeo = makeRoundedBox(0.072 * S, 0.14 * S, 0.042 * S, 0.008 * S, 2, smoothVal);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    const legFootPositions = [];

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const sA = Math.sin(ang);
        const cA = Math.cos(ang);
        const topPt = [sA * (L.rDrum + 0.012 * S), L.drumBotY + 0.19 * S, cA * (L.rDrum + 0.012 * S)];
        const botPt = [sA * L.legSpreadR, 0.024 * S, cA * L.legSpreadR];
        legFootPositions.push([sA * (L.legSpreadR * 0.94), 0.13 * S, cA * (L.legSpreadR * 0.94)]);

        const brk = makeMesh(`extractor_leg_bracket_${i + 1}`, bracketGeo, matCast);
        brk.position.set(sA * (L.rDrum + 0.004 * S), L.drumBotY + 0.19 * S, cA * (L.rDrum + 0.004 * S));
        brk.rotation.y = ang;
        animGroup.add(brk);

        for (const dy of [-0.04 * S, 0.04 * S]) {
            const bolt = makeMesh(`extractor_leg_bolt_${i + 1}_${dy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sA * (L.rDrum + 0.022 * S), L.drumBotY + 0.19 * S + dy, cA * (L.rDrum + 0.022 * S));
            bolt.rotation.x = Math.PI * 0.5;
            bolt.rotation.z = -ang;
            animGroup.add(bolt);
        }

        makeStrutBetween(`extractor_leg_strut_${i + 1}`, topPt, botPt, [0.024 * S, 0.022 * S], matCast, {
            embed: 0.016 * S, radialSeg: 10, parent: animGroup
        });

        const pad = makeMesh(`extractor_rubber_foot_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(sA * L.legSpreadR, 0, cA * L.legSpreadR);
        animGroup.add(pad);

        const gussetTop = [sA * (L.rDrum * 0.68), L.drumBotY + 0.015 * S, cA * (L.rDrum * 0.68)];
        const gussetMid = [sA * (L.legSpreadR * 0.92), 0.15 * S, cA * (L.legSpreadR * 0.92)];
        makeStrutBetween(`extractor_leg_gusset_${i + 1}`, gussetTop, gussetMid, 0.015 * S, matCast, {
            embed: 0.014 * S, radialSeg: 8, parent: animGroup
        });
    }
    // Rear & side tie-bars between legs (keep front +Z open for bucket clearance)
    makeStrutBetween('extractor_tie_bar_l', legFootPositions[0], legFootPositions[1], 0.014 * S, matCast, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('extractor_tie_bar_r', legFootPositions[1], legFootPositions[2], 0.014 * S, matCast, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    footPadGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();

    // 3. Side Carry Handles (-X and +X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.rDrum + 0.008 * S);
        const hy = L.drumTopY - 0.22 * S;
        const handlePts = [
            [hx - sgn * 0.015 * S, hy, -0.075 * S],
            [hx + sgn * 0.055 * S, hy - 0.012 * S, -0.062 * S],
            [hx + sgn * 0.062 * S, hy - 0.018 * S, 0],
            [hx + sgn * 0.055 * S, hy - 0.012 * S, 0.062 * S],
            [hx - sgn * 0.015 * S, hy, 0.075 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 14, 8);
        animGroup.add(makeMesh(`extractor_carry_handle_${tag}`, handleGeo, matBrass));
        handleGeo.dispose();

        const plateGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.20 * S, 0.006 * S, 1, smoothVal);
        const plate = makeMesh(`extractor_handle_plate_${tag}`, plateGeo, matCast);
        plate.position.set(sgn * (L.rDrum - 0.002 * S), hy, 0);
        animGroup.add(plate);
        plateGeo.dispose();
    }

    // 4. Rotary Centrifugal Basket & Honeycomb Frames (rotor_pivot: Y-axis spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: hasElectricMotor ? 36 : 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftBotY = (L.drumBotY + 0.16 * S) - L.rotorY;
    const shaftTopY = (L.gearboxY + 0.02 * S) - L.rotorY;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY], [0.022 * S, shaftBotY], [0.022 * S, shaftTopY], [0, shaftTopY]
    ], 10);
    rotorPivot.add(markNamedPart(makeMesh('rotor_center_shaft', shaftGeo, matBasketY)));
    shaftGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rBasket, 0.011 * S, 8, segDrum);
    ringGeo.rotateX(Math.PI * 0.5);
    const topRing = makeMesh('rotor_cage_ring_top', ringGeo, matBasketY);
    topRing.position.y = L.basketH * 0.46;
    const botRing = makeMesh('rotor_cage_ring_bot', ringGeo, matBasketY);
    botRing.position.y = -L.basketH * 0.46;
    rotorPivot.add(topRing, botRing);
    ringGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.052 * S, -0.022 * S], [0.052 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    const hubTop = makeMesh('rotor_spider_hub_top', hubGeo, matBasketY);
    hubTop.position.y = L.basketH * 0.46;
    const hubBot = makeMesh('rotor_spider_hub_bot', hubGeo, matBasketY);
    hubBot.position.y = -L.basketH * 0.46;
    rotorPivot.add(hubTop, hubBot);
    hubGeo.dispose();

    const frameW = Math.min(0.24 * S, (2 * Math.PI * L.rBasket * 0.62) / L.frameCount);
    const frameH = L.basketH * 0.84;
    const frameThick = 0.026 * S;
    const woodTopBarGeo = makeRoundedBox(frameW + 0.024 * S, 0.022 * S, frameThick + 0.006 * S, 0.004 * S, 1, 2.5);
    const woodSideBarGeo = makeRoundedBox(0.018 * S, frameH, frameThick, 0.003 * S, 1, 2.5);
    const waxSlabGeo = makeRoundedBox(frameW - 0.024 * S, frameH - 0.036 * S, frameThick * 0.62, 0.004 * S, 1, 2.5);

    for (let f = 0; f < L.frameCount; f++) {
        const ang = (f / L.frameCount) * Math.PI * 2;
        const sA = Math.sin(ang);
        const cA = Math.cos(ang);
        const rSpoke = L.rBasket;

        makeStrutBetween(`rotor_spoke_top_${f + 1}`, [0, L.basketH * 0.46, 0], [sA * rSpoke, L.basketH * 0.46, cA * rSpoke], 0.009 * S, matBasketY, { embed: 0.008 * S, radialSeg: 6, parent: rotorPivot });
        makeStrutBetween(`rotor_spoke_bot_${f + 1}`, [0, -L.basketH * 0.46, 0], [sA * rSpoke, -L.basketH * 0.46, cA * rSpoke], 0.009 * S, matBasketY, { embed: 0.008 * S, radialSeg: 6, parent: rotorPivot });
        makeStrutBetween(`rotor_cage_post_${f + 1}`, [sA * rSpoke, -L.basketH * 0.46, cA * rSpoke], [sA * rSpoke, L.basketH * 0.46, cA * rSpoke], 0.008 * S, matBasketY, { embed: 0.008 * S, radialSeg: 6, parent: rotorPivot });

        const frameGroup = new THREE.Group();
        frameGroup.name = `rotor_honey_frame_${f + 1}`;
        const rFrame = L.rBasket * 0.72;
        frameGroup.position.set(sA * rFrame, 0, cA * rFrame);
        frameGroup.rotation.y = ang;

        const topBar = makeMesh(`rotor_frame_top_${f + 1}`, woodTopBarGeo, matFrameWoodY);
        topBar.position.y = frameH * 0.5;
        const botBar = makeMesh(`rotor_frame_bot_${f + 1}`, woodTopBarGeo, matFrameWoodY);
        botBar.position.y = -frameH * 0.5;
        const sideL = makeMesh(`rotor_frame_side_l_${f + 1}`, woodSideBarGeo, matFrameWoodY);
        sideL.position.x = frameW * 0.5 - 0.009 * S;
        const sideR = makeMesh(`rotor_frame_side_r_${f + 1}`, woodSideBarGeo, matFrameWoodY);
        sideR.position.x = -frameW * 0.5 + 0.009 * S;
        const wax = makeMesh(`rotor_honeycomb_${f + 1}`, waxSlabGeo, matHoneycombY);

        frameGroup.add(topBar, botBar, sideL, sideR, wax);
        rotorPivot.add(frameGroup);
    }
    woodTopBarGeo.dispose();
    woodSideBarGeo.dispose();
    waxSlabGeo.dispose();

    // 5. Top Crossbar Bridge, Clamps, Clear Half-Lids (Rear Fixed + Front Hinged lid_pivot)
    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDrum * 2.18, 0.048 * S, 0.095 * S, 0.010 * S, 2, smoothVal));
    const crossbar = markNamedPart(makeMesh('extractor_crossbar_bridge', crossbarGeo, matCast));
    crossbar.position.set(0, L.drumTopY + 0.032 * S, 0);
    animGroup.add(crossbar);
    crossbarGeo.dispose();

    const clampGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.115 * S, 0.010 * S, 1, smoothVal);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.032 * S, 0.042 * S], [0.028 * S, 0.058 * S], [0, 0.058 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clampMesh = makeMesh(`extractor_rim_clamp_${tag}`, clampGeo, matCast);
        clampMesh.position.set(sgn * (L.rDrum + 0.015 * S), L.drumTopY + 0.020 * S, 0);
        const wingKnob = makeMesh(`extractor_clamp_knob_${tag}`, knobGeo, matBrass);
        wingKnob.position.set(sgn * (L.rDrum + 0.015 * S), L.drumTopY + 0.054 * S, 0);
        animGroup.add(clampMesh, wingKnob);
    }
    clampGeo.dispose();
    knobGeo.dispose();

    // Semicircular Clear Acrylic Lid Halves
    const halfLidGeo = new THREE.CylinderGeometry(L.rDrum - 0.012 * S, L.rDrum - 0.012 * S, 0.012 * S, segDrum, 1, false, -Math.PI * 0.5, Math.PI);
    const rearLid = makeMesh('extractor_lid_rear_glass', halfLidGeo, matGlass, false);
    rearLid.rotation.y = Math.PI;
    rearLid.position.set(0, L.drumTopY + 0.016 * S, -0.012 * S);
    animGroup.add(rearLid);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.drumTopY + 0.018 * S, 0.042 * S], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const frontLid = markNamedPart(makeMesh('extractor_lid_front_glass', halfLidGeo, matGlass, false));
    frontLid.position.set(0, -0.002 * S, -0.028 * S);
    lidOffset.add(frontLid);
    halfLidGeo.dispose();

    const lidHandlePts = [
        [-0.065 * S, 0.002 * S, L.rDrum * 0.62],
        [-0.058 * S, 0.036 * S, L.rDrum * 0.64],
        [0, 0.042 * S, L.rDrum * 0.65],
        [0.058 * S, 0.036 * S, L.rDrum * 0.64],
        [0.065 * S, 0.002 * S, L.rDrum * 0.62]
    ];
    const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.010 * S, 12, 8);
    lidOffset.add(makeMesh('extractor_lid_handle', lidHandleGeo, matBrass));
    lidHandleGeo.dispose();

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.025 * S], [0.014 * S, -0.025 * S], [0.014 * S, 0.025 * S], [0, 0.025 * S]], 8);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-0.18 * S, 0.18 * S]) {
        const kn = makeMesh(`extractor_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
        kn.position.set(sx, 0, 0);
        lidOffset.add(kn);
    }
    hingeKnuckleGeo.dispose();

    // 6. Central Bevel Gearbox & Concentric Spoked Flywheel Hand Crank (gear_pivot: X-axis spin, radial_x AO)
    const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 0.16 * S, 0.022 * S, 2, smoothVal));
    const gearbox = markNamedPart(makeMesh('extractor_bevel_gearbox', gearboxGeo, matCast));
    gearbox.position.set(0, L.gearboxY, 0);
    animGroup.add(gearbox);
    gearboxGeo.dispose();

    // Horizontal Drive Axle from Gearbox to Right Side (+X) Flywheel
    const driveShaftGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, L.crankX - 0.02 * S], [0.018 * S, L.crankX + 0.01 * S], [0, L.crankX + 0.01 * S]
    ], 10);
    driveShaftGeo.rotateZ(-Math.PI * 0.5);
    const driveShaft = makeMesh('extractor_horizontal_shaft', driveShaftGeo, matDrum);
    driveShaft.position.set(0.02 * S, L.gearboxY, 0);
    animGroup.add(driveShaft);
    driveShaftGeo.dispose();

    const shaftCollarGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    shaftCollarGeo.rotateZ(-Math.PI * 0.5);
    const shaftCollar = makeMesh('extractor_shaft_collar', shaftCollarGeo, matBrass);
    shaftCollar.position.set(L.rDrum * 0.92, L.gearboxY, 0);
    animGroup.add(shaftCollar);
    shaftCollarGeo.dispose();

    // Concentric Spoked Flywheel + Balanced Handle on gear_pivot (eccentricity <= 4%)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.crankX, L.gearboxY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: hasElectricMotor ? 0 : 28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const fwRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.018 * S, 10, segDrum);
    fwRimGeo.rotateY(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('extractor_flywheel_rim', fwRimGeo, matFlywheelX)));
    fwRimGeo.dispose();

    const fwHubGeo = makeLatheProfile([
        [0, -0.028 * S], [0.042 * S, -0.028 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    fwHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('extractor_flywheel_hub', fwHubGeo, matCast));
    fwHubGeo.dispose();

    const fwSpokeGeo = makeRoundedBox(0.018 * S, L.rFlywheel * 1.92, 0.022 * S, 0.005 * S, 1, 2.5);
    const fwSpokeA = makeMesh('extractor_flywheel_spoke_a', fwSpokeGeo, matFlywheelX);
    const fwSpokeB = makeMesh('extractor_flywheel_spoke_b', fwSpokeGeo, matFlywheelX);
    fwSpokeB.rotation.x = Math.PI * 0.5;
    gearPivot.add(fwSpokeA, fwSpokeB);
    fwSpokeGeo.dispose();

    // Balanced Wooden Handle Knob (+Y) and Counterweight Boss (-Y) so centroid stays concentric
    const crankKnobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.022 * S, 0.025 * S], [0.025 * S, 0.065 * S], [0.018 * S, 0.095 * S], [0, 0.098 * S]
    ], 10);
    crankKnobGeo.rotateZ(-Math.PI * 0.5);
    const crankKnob = makeMesh('extractor_crank_handle', crankKnobGeo, matHandleWoodX);
    crankKnob.position.set(0.010 * S, L.rFlywheel * 0.88, 0);
    gearPivot.add(crankKnob);
    crankKnobGeo.dispose();

    const counterWeightGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.036 * S], [0.018 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    counterWeightGeo.rotateZ(-Math.PI * 0.5);
    const counterWeight = makeMesh('extractor_crank_counterweight', counterWeightGeo, matFlywheelX);
    counterWeight.position.set(0.008 * S, -L.rFlywheel * 0.88, 0);
    gearPivot.add(counterWeight);
    counterWeightGeo.dispose();

    // 7. Front Honey Gate Guillotine Valve (+Z) & Rear CIP Sanitary Port (-Z)
    const gateFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [L.rSpout + 0.014 * S, 0.032 * S],
        [L.rSpout + 0.014 * S, 0.088 * S], [L.rSpout, 0.094 * S], [0, 0.094 * S]
    ], segSmall);
    gateFlangeGeo.rotateX(Math.PI * 0.5);
    const gateBody = markNamedPart(makeMesh('extractor_honey_gate_body', gateFlangeGeo, matBrass));
    gateBody.position.set(0, L.gateY, L.rDrum - 0.018 * S);
    animGroup.add(gateBody);
    gateFlangeGeo.dispose();

    const gatePlateGeo = makeRoundedBox(0.082 * S, 0.115 * S, 0.016 * S, 0.005 * S, 1, smoothVal);
    const gatePlate = makeMesh('extractor_honey_gate_plate', gatePlateGeo, matCast);
    gatePlate.position.set(0, L.gateY + 0.024 * S, L.rDrum + 0.056 * S);
    animGroup.add(gatePlate);
    gatePlateGeo.dispose();

    const gateLeverGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, smoothVal);
    const gateLever = makeMesh('extractor_honey_gate_lever', gateLeverGeo, matBrass);
    gateLever.position.set(0.028 * S, L.gateY + 0.072 * S, L.rDrum + 0.064 * S);
    gateLever.rotation.z = -0.28;
    animGroup.add(gateLever);
    gateLeverGeo.dispose();

    const dripGeo = makeLatheProfile([
        [0, -0.028 * S], [0.014 * S, -0.018 * S], [0.018 * S, 0], [0.010 * S, 0.022 * S], [0, 0.026 * S]
    ], 10);
    const honeyDrip = makeMesh('extractor_honey_drip', dripGeo, matHoney);
    honeyDrip.position.set(0, L.gateY - 0.038 * S, L.rDrum + 0.062 * S);
    animGroup.add(honeyDrip);
    dripGeo.dispose();

    // Rear CIP Sanitary Flange Port (-Z) for Back-3/4 Polish & port_b
    const cipGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.026 * S], [0.044 * S, 0.032 * S], [0.044 * S, 0.076 * S], [0, 0.076 * S]
    ], segSmall);
    cipGeo.rotateX(-Math.PI * 0.5);
    const cipPort = makeMesh('extractor_cip_rear_port', cipGeo, matCast);
    cipPort.position.set(0, L.gateY + 0.04 * S, -(L.rDrum - 0.016 * S));
    animGroup.add(cipPort);
    cipGeo.dispose();

    // Rear Inspection Nameplate Plate (Flat curved-cleared plaque on -Z)
    const rearPlaqueGeo = makeRoundedBox(0.24 * S, 0.095 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const rearPlaque = makeMesh('extractor_rear_plaque', rearPlaqueGeo, matCast);
    rearPlaque.position.set(0, L.drumBotY + 0.44 * S, -(L.rDrum + 0.004 * S));
    animGroup.add(rearPlaque);
    rearPlaqueGeo.dispose();
    mountSurfaceDecal('extractor_rear_nameplate', rearPlaque, matNameplate, [0.21 * S, 0.078 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front-Left Circular RPM Dial Bezel on Gearbox Front + Decal
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.dialCapDia * 0.56, 0], [L.dialCapDia * 0.56, 0.022 * S], [L.dialCapDia * 0.50, 0.028 * S], [0, 0.028 * S]
    ], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = markNamedPart(makeMesh('extractor_rpm_dial_bezel', dialBezelGeo, matBrass));
    dialBezel.position.set(-0.042 * S, L.gearboxY + 0.004 * S, 0.076 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    mountSurfaceDecal('extractor_rpm_dial_face', dialBezel, matRpmDial, [L.dialCapDia * 0.88, L.dialCapDia * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Structure Knob 1: Optional Electric Drive Motor & Speed Controller
    if (hasElectricMotor) {
        const motorGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S], [0.094 * S, 0.165 * S],
            [0.082 * S, 0.195 * S], [0.056 * S, 0.215 * S], [0, 0.218 * S]
        ], 16);
        const motorBody = markNamedPart(makeMesh('extractor_drive_motor', motorGeo, matCast));
        motorBody.position.set(0, L.gearboxY + 0.060 * S, 0);
        animGroup.add(motorBody);
        motorGeo.dispose();

        const finRingGeo = new THREE.TorusGeometry(0.096 * S, 0.008 * S, 6, 16);
        finRingGeo.rotateX(Math.PI * 0.5);
        for (let k = 0; k < 4; k++) {
            const fin = makeMesh(`extractor_motor_fin_${k + 1}`, finRingGeo, matDrum);
            fin.position.set(0, L.gearboxY + 0.095 * S + k * 0.032 * S, 0);
            animGroup.add(fin);
        }
        finRingGeo.dispose();

        // Status Beacon Dome on Top of Motor
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const beaconBase = makeMesh('extractor_beacon_base', beaconBaseGeo, matBrass);
        beaconBase.position.set(0, L.gearboxY + 0.272 * S, 0);
        const beaconDome = makeMesh('extractor_status_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        beaconDome.position.set(0, L.gearboxY + 0.298 * S, 0);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();

        // Side-Mounted Speed Controller Box (-X side on Crossbar) + Conduit
        const ctrlGeo = makeRecessedPanel(0.11 * S, 0.145 * S, 0.075 * S, 0.014 * S, 0.012 * S, 0.008 * S, { face: '+z' });
        const ctrlBox = markNamedPart(makeMesh('extractor_speed_controller', ctrlGeo, matCast));
        ctrlBox.position.set(-0.24 * S, L.gearboxY + 0.025 * S, 0);
        animGroup.add(ctrlBox);
        ctrlGeo.dispose();

        const dialKnobGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        dialKnobGeo.rotateX(Math.PI * 0.5);
        const speedKnob = makeMesh('extractor_speed_knob', dialKnobGeo, matBrass);
        speedKnob.position.set(-0.24 * S, L.gearboxY + 0.005 * S, 0.032 * S);
        animGroup.add(speedKnob);
        dialKnobGeo.dispose();

        const powerLed = makeMesh('extractor_ctrl_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
        powerLed.position.set(-0.24 * S, L.gearboxY + 0.056 * S, 0.034 * S);
        animGroup.add(powerLed);

        const conduitPts = [
            [-0.19 * S, L.gearboxY + 0.065 * S, -0.015 * S],
            [-0.14 * S, L.gearboxY + 0.145 * S, -0.022 * S],
            [-0.08 * S, L.gearboxY + 0.160 * S, -0.010 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.010 * S, 10, 6);
        animGroup.add(makeMesh('extractor_motor_conduit', conduitGeo, matRubber));
        conduitGeo.dispose();
    } else {
        // Manual Mode Top Gearbox Cap Plate
        const capGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.024 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
        ], 14);
        const capMesh = markNamedPart(makeMesh('extractor_manual_cap', capGeo, matBrass));
        capMesh.position.set(0, L.gearboxY + 0.060 * S, 0);
        animGroup.add(capMesh);
        capGeo.dispose();
    }

    // 9. Structure Knob 2: Optional Stainless Strainer & Honey Catch Bucket under Front Spout
    if (hasCatchBucket) {
        const bz = L.rDrum + 0.065 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0],
            [L.rBucket * 0.84, 0],
            [L.rBucket, L.bucketH - 0.015 * S],
            [L.rBucket + 0.014 * S, L.bucketH],
            [L.rBucket - 0.010 * S, L.bucketH],
            [L.rBucket - 0.014 * S, L.bucketH - 0.025 * S],
            [L.rBucket * 0.80, 0.025 * S],
            [0, 0.025 * S]
        ], segDrum);
        const bucketMesh = markNamedPart(makeMesh('extractor_catch_bucket', bucketGeo, matDrum));
        bucketMesh.position.set(0, 0, bz);
        animGroup.add(bucketMesh);
        bucketGeo.dispose();

        const bucketHoneyGeo = makeLatheProfile([
            [0, 0.032 * S],
            [L.rBucket * 0.88, 0.032 * S],
            [L.rBucket * 0.92, L.bucketH * 0.72],
            [0, L.bucketH * 0.72]
        ], segDrum);
        const bucketHoney = makeMesh('extractor_bucket_honey', bucketHoneyGeo, matHoney);
        bucketHoney.position.set(0, 0, bz);
        animGroup.add(bucketHoney);
        bucketHoneyGeo.dispose();

        const strainerRingGeo = new THREE.TorusGeometry(L.rBucket + 0.008 * S, 0.010 * S, 8, segDrum);
        strainerRingGeo.rotateX(Math.PI * 0.5);
        const strainerRing = makeMesh('extractor_strainer_ring', strainerRingGeo, matBrass);
        strainerRing.position.set(0, L.bucketH + 0.006 * S, bz);
        animGroup.add(strainerRing);
        strainerRingGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.gateY, L.rDrum + 0.088 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.gateY + 0.04 * S, -(L.rDrum + 0.068 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([drumMesh, crossbar], { name: 'col_extractor_drum', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_extractor_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}