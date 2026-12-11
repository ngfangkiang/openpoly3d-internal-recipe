// Asset: farm_hay_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Tandem-axle agricultural hay trailer with steerable front dolly, articulated hitch & tailgate, slatted oak racks, and tiered hay bale loads.

export const meta = {
    id: 'farm_hay_trailer',
    name: 'Farm Hay Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['vehicle', 'trailer', 'farm', 'hay', 'agriculture', 'rural', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'tractor_green', 'weathered_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        hayLoadTier: { type: 'select', group: 'structure', default: 'full_stack', options: ['empty', 'half_stack', 'full_stack'] },
        tailgateOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Full Load', values: { colorway: 'barn_red', accentColor: '', bedLength: 3.6, hayLoadTier: 'full_stack', tailgateOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Empty Flatbed', values: { colorway: 'weathered_timber', accentColor: '', bedLength: 3.0, hayLoadTier: 'empty', tailgateOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Harvest Open', values: { colorway: 'tractor_green', accentColor: '', bedLength: 4.4, hayLoadTier: 'full_stack', tailgateOpen: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Dusk Road Haul', values: { colorway: 'barn_red', accentColor: '#FF9E2C', bedLength: 3.8, hayLoadTier: 'half_stack', tailgateOpen: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unloading Half Load', values: { colorway: 'tractor_green', accentColor: '#D4A24C', bedLength: 3.4, hayLoadTier: 'half_stack', tailgateOpen: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_utility_tractor', 'red_timber_barn', 'wooden_grain_silo', 'farm_windmill_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'tractor_green', 'weathered_timber'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 3.0, 4.4, 3.6);
    const hayLoadTier = pick(options.hayLoadTier, ['empty', 'half_stack', 'full_stack'], 'full_stack');
    const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hayLoadTier, tailgateOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { paint: '#B8363B', wood: '#A27143', woodDark: '#6B4728', rim: '#E5CFA0', marker: '#FF9E2C', toolbox: '#8C2A2E' },
        tractor_green: { paint: '#2E6F40', wood: '#9C6B3F', woodDark: '#614023', rim: '#E8C547', marker: '#FFB703', toolbox: '#235632' },
        weathered_timber: { paint: '#52606D', wood: '#8E6D4B', woodDark: '#59422C', rim: '#B8C4D0', marker: '#FF9E2C', toolbox: '#3E4954' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const markerHex = resolveHex(accentColor, pal.marker);

    const bedL = bedLength * S;
    const bedHalfL = bedL * 0.5;
    const rWheel = 0.42 * S;
    const L = strictLayout({
        S,
        bedL,
        bedHalfL,
        bedW: 1.98 * S,
        bedHalfW: 0.99 * S,
        rWheel,
        tireW: 0.28 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: bedHalfL * 0.58,
        rearAxleZ: -bedHalfL * 0.56,
        frameY: rWheel + 0.24 * S,
        frameHalfW: 0.54 * S,
        bedY: rWheel * 2 + 0.11 * S,
        plankThick: 0.055 * S,
        rackH: 0.72 * S,
        tongueLen: 1.18 * S,
        baleW: 0.78 * S,
        baleH: 0.44 * S,
        baleL: 0.98 * S
    });

    const matPaint = makeMat('mat_trailer_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.45, weathering: 'subtle'
    });
    const matToolbox = makeMat('mat_trailer_toolbox', 'primary_surface', {
        color: pal.toolbox, roughness: 0.46, metalness: 0.16, weathering: 'subtle'
    });
    const matWood = makeMat('mat_trailer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_trailer_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_trailer_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_trailer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matHay = makeMat('mat_hay_bale', 'cloth_accent', {
        color: '#D8B24C', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket', normalScale: 1.15
    });
    const matHayShade = makeMat('mat_hay_bale_alt', 'cloth_accent', {
        color: '#CCA23E', roughness: 0.91, metalness: 0.0, microKind: 'woven_basket', normalScale: 1.15
    });
    const matTwine = makeMat('mat_sisal_twine', 'cloth_accent', {
        color: '#8E683E', roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matMarker = makeMat('mat_trailer_marker', 'emissive_core', {
        color: markerHex, roughness: 0.16, metalness: 0.05,
        emissive: markerHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: markerHex, dayEmissiveIntensity: 0.24,
        nightEmissive: markerHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_farm_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.88)';
        ctx.lineWidth = 7;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MEADOWVALE FARM', w * 0.5, h * 0.42, w - 72);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HAY & GRAIN · MAX 4 TON', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.04 });

    const matDecalSmv = makeCanvasDecal('mat_smv_triangle_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.08);
        ctx.lineTo(w * 0.92, h * 0.88);
        ctx.lineTo(w * 0.08, h * 0.88);
        ctx.closePath();
        ctx.fillStyle = '#D92626';
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#3A1010';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.78);
        ctx.lineTo(w * 0.22, h * 0.78);
        ctx.closePath();
        ctx.fillStyle = '#FF7A1A';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08, nightEmissive: '#FF5511', nightEmissiveIntensity: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const mx = rHex(applied.accentColor, p.marker);
        if (matByName.mat_trailer_paint) matByName.mat_trailer_paint.color.set(p.paint);
        if (matByName.mat_trailer_toolbox) matByName.mat_trailer_toolbox.color.set(p.toolbox);
        if (matByName.mat_trailer_wood) matByName.mat_trailer_wood.color.set(p.wood);
        if (matByName.mat_trailer_wood_dark) matByName.mat_trailer_wood_dark.color.set(p.woodDark);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_marker) {
            matByName.mat_trailer_marker.color.set(mx);
            setDayEmissive(matByName.mat_trailer_marker, mx, 0.24);
            setNightEmissive(matByName.mat_trailer_marker, mx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Undercarriage Steel Chassis Rails & Crossmembers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, L.bedL * 0.94, 0.016 * S, 2, 2.5)), matIron);
        rail.position.set(sgn * L.frameHalfW, L.frameY, 0);
        chassisPivot.add(rail);
    }

    const crossCount = 5;
    for (let i = 0; i < crossCount; i++) {
        const u = i / (crossCount - 1);
        const cz = -L.bedHalfL * 0.88 + u * (L.bedL * 0.88);
        const cross = makeMesh(`chassis_crossmember_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.09 * S, 0.10 * S, 0.014 * S, 2, 2.5)), matIron);
        cross.position.set(0, L.bedY - 0.06 * S, cz);
        chassisPivot.add(cross);
    }

    // 2. Heavy Timber Flatbed Deck & Steel Perimeter Rub-Rail
    const plankCount = 7;
    const plankGap = 0.012 * S;
    const plankW = (L.bedW - 0.10 * S - plankGap * (plankCount - 1)) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -L.bedHalfW + 0.05 * S + plankW * 0.5 + i * (plankW + plankGap);
        const pMat = i % 2 === 0 ? matWood : matWoodDark;
        const plank = makeMesh(`bed_plank_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankThick, L.bedL - 0.06 * S, 0.008 * S, 1, 2.4)), pMat);
        plank.position.set(px, L.bedY, 0);
        plank.rotation.y = (rand() - 0.5) * 0.004;
        chassisPivot.add(plank);
    }

    let sideRailLMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(`bed_rub_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.13 * S, L.bedL + 0.02 * S, 0.012 * S, 2, 2.5)), matPaint));
        sideRail.position.set(sgn * (L.bedHalfW + 0.01 * S), L.bedY + 0.015 * S, 0);
        chassisPivot.add(sideRail);
        if (sgn > 0) sideRailLMesh = sideRail;
    }
    const frontSill = makeMesh('bed_front_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.06 * S, 0.13 * S, 0.075 * S, 0.012 * S, 2, 2.5)), matPaint);
    frontSill.position.set(0, L.bedY + 0.015 * S, L.bedHalfL + 0.005 * S);
    const rearSill = makeMesh('bed_rear_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.06 * S, 0.14 * S, 0.08 * S, 0.012 * S, 2, 2.5)), matIron);
    rearSill.position.set(0, L.bedY - 0.01 * S, -L.bedHalfL - 0.005 * S);
    chassisPivot.add(frontSill, rearSill);

    // Tie-down D-rings along outer rub-rails
    const dRingGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const rz = -L.bedHalfL * 0.65 + i * (L.bedHalfL * 0.65);
            const ring = makeMesh(`tie_down_ring_${tag}_${i + 1}`, dRingGeo, matIron);
            ring.position.set(sgn * (L.bedHalfW + 0.048 * S), L.bedY - 0.01 * S, rz);
            ring.rotation.y = Math.PI * 0.5;
            chassisPivot.add(ring);
        }
    }
    dRingGeo.dispose();

    // 3. Leaf-Spring Suspension, Axles, Fenders & 4 Agricultural Wheels
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.038 * S, 6, 14, Math.PI);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springPts = [
                [sgn * L.frameHalfW, L.frameY - 0.04 * S, zPos + 0.34 * S],
                [sgn * L.frameHalfW, L.rWheel + 0.035 * S, zPos],
                [sgn * L.frameHalfW, L.frameY - 0.04 * S, zPos - 0.34 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.028 * S, 0.036 * S, 0.028 * S], 10, 6, { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matIron));
            springGeo.dispose();

            const fender = makeMesh(`mudguard_fender_${axleTag}${side}`, fenderGeo, matPaint);
            fender.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
            fender.scale.set(1.9, 1.0, 1.0);
            chassisPivot.add(fender);

            makeStrutBetween(
                `fender_brace_${axleTag}${side}`,
                [sgn * (L.frameHalfW + 0.02 * S), L.bedY - 0.04 * S, zPos],
                [sgn * L.trackHalfW, L.rWheel + L.rWheel + 0.045 * S, zPos],
                0.020 * S, matIron, { parent: chassisPivot }
            );

            const wheelHost = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, wheelHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelRadius: L.rWheel, tireWidth: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matIron });
        }
    }
    fenderGeo.dispose();

    // 4. Articulated Front A-Frame Hitch Tongue, Clevis Ring, Safety Chains & Jockey Jack
    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.frameY, L.bedHalfL - 0.04 * S], {
        role: 'hitch_drawbar', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 25] }
    }));
    const tipLocal = [0, -0.10 * S, L.tongueLen];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`drawbar_arm_${tag}`, [sgn * 0.44 * S, 0.02 * S, -0.06 * S], [sgn * 0.04 * S, tipLocal[1], tipLocal[2] - 0.06 * S], 0.042 * S, matIron, { parent: hitchPivot });
        const chainGeo = makeTaperedTube([
            [sgn * 0.14 * S, tipLocal[1] - 0.02 * S, L.tongueLen * 0.72],
            [sgn * 0.18 * S, tipLocal[1] - 0.13 * S, L.tongueLen * 0.86],
            [sgn * 0.09 * S, tipLocal[1] - 0.04 * S, L.tongueLen * 0.98]
        ], 0.013 * S, 10, 6);
        hitchPivot.add(makeMesh(`safety_chain_${tag}`, chainGeo, matIron));
        chainGeo.dispose();
    }

    const gusset = makeMesh('drawbar_gusset_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.04 * S, 0.34 * S, 0.010 * S, 1, 2.4)), matIron);
    gusset.position.set(0, -0.03 * S, L.tongueLen * 0.48);
    const couplerBlock = makeMesh('hitch_coupler_block', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.18 * S, 0.014 * S, 2, 2.5)), matIron);
    couplerBlock.position.set(0, tipLocal[1], tipLocal[2] - 0.02 * S);
    const hitchRing = makeMesh('hitch_clevis_ring', new THREE.TorusGeometry(0.068 * S, 0.022 * S, 8, 16), matIron);
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(0, tipLocal[1], tipLocal[2] + 0.09 * S);
    const hitchPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.14 * S], [0.036 * S, 0.15 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]], 10);
    const hitchPin = makeMesh('hitch_lock_pin', hitchPinGeo, matBrass);
    hitchPin.position.set(0, tipLocal[1] - 0.06 * S, tipLocal[2] + 0.02 * S);
    hitchPinGeo.dispose();

    const jackPost = makeMesh('jockey_jack_post', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.44 * S, 0.068 * S, 0.010 * S, 1, 2.4)), matIron);
    jackPost.position.set(0, -0.06 * S, L.tongueLen * 0.48);
    const jackFoot = makeMesh('jockey_jack_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.4)), matIron);
    jackFoot.position.set(0, -0.28 * S, L.tongueLen * 0.48);
    const jackCrank = makeMesh('jockey_jack_crank', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.4)), matBrass);
    jackCrank.position.set(0.08 * S, 0.17 * S, L.tongueLen * 0.48);
    hitchPivot.add(gusset, couplerBlock, hitchRing, hitchPin, jackPost, jackFoot, jackCrank);

    // 5. Slatted Hardwood Side Hay-Racks & Front Headboard + Rider Perch Bench
    const stakeCount = 4;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rackX = sgn * (L.bedHalfW - 0.03 * S);
        for (let i = 0; i < stakeCount; i++) {
            const u = i / (stakeCount - 1);
            const sz = -L.bedHalfL + 0.14 * S + u * (L.bedL - 0.28 * S);
            const pocket = makeMesh(`stake_pocket_${tag}_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, 0.095 * S, 0.010 * S, 1, 2.4)), matIron);
            pocket.position.set(sgn * (L.bedHalfW + 0.012 * S), L.bedY + 0.015 * S, sz);
            const stake = makeMesh(`rack_stake_${tag}_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rackH + 0.06 * S, 0.064 * S, 0.010 * S, 1, 2.4)), matWoodDark);
            stake.position.set(rackX, L.bedY + L.rackH * 0.5, sz);
            chassisPivot.add(pocket, stake);
        }
        for (let r = 0; r < 3; r++) {
            const slatY = L.bedY + (0.18 + r * 0.23) * S;
            const slat = makeMesh(`rack_slat_${tag}_${r + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.125 * S, L.bedL - 0.12 * S, 0.008 * S, 1, 2.4)), r === 1 ? matPaint : matWood);
            slat.position.set(sgn * (L.bedHalfW + 0.008 * S), slatY, 0);
            chassisPivot.add(slat);
            if (sgn > 0 && r === 1) {
                mountSurfaceDecal('farm_stencil_l', slat, matDecalBadge, [1.22 * S, 0.42 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });
            }
            if (sgn < 0 && r === 1) {
                mountSurfaceDecal('farm_stencil_r', slat, matDecalBadge, [1.22 * S, 0.42 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });
            }
        }
    }

    // Front Headboard & Farmer Perch Bench
    for (const fx of [-0.68 * S, 0, 0.68 * S]) {
        const fStake = makeMesh(`headboard_stake_${fx > 0 ? 'l' : fx < 0 ? 'r' : 'c'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.rackH + 0.16 * S, 0.058 * S, 0.010 * S, 1, 2.4)), matWoodDark);
        fStake.position.set(fx, L.bedY + (L.rackH + 0.10 * S) * 0.5, L.bedHalfL - 0.03 * S);
        chassisPivot.add(fStake);
    }
    for (let r = 0; r < 3; r++) {
        const fSlat = makeMesh(`headboard_slat_${r + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.4)), r === 1 ? matPaint : matWood);
        fSlat.position.set(0, L.bedY + (0.20 + r * 0.24) * S, L.bedHalfL + 0.01 * S);
        chassisPivot.add(fSlat);
    }
    const frontBench = markNamedPart(makeMesh('front_rider_bench', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.055 * S, 0.30 * S, 0.012 * S, 2, 2.4)), matWood));
    frontBench.position.set(0, L.bedY + 0.36 * S, L.bedHalfL + 0.15 * S);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bench_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.28 * S, L.bedY + 0.04 * S, L.bedHalfL + 0.01 * S], [sgn * 0.28 * S, L.bedY + 0.34 * S, L.bedHalfL + 0.24 * S], 0.022 * S, matIron, { parent: chassisPivot });
    }
    chassisPivot.add(frontBench);

    // 6. Articulated Rear Tailgate (Hinged at Rear Sill, Opens Backward via -X Rotation)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedY + 0.03 * S, -L.bedHalfL + 0.01 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateOpen * (Math.PI * 0.52), 0, 0] });
    const tgH = L.rackH * 0.90;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`tailgate_stile_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, tgH, 0.052 * S, 0.008 * S, 1, 2.4)), matWoodDark);
        stile.position.set(sgn * (L.bedHalfW - 0.12 * S), tgH * 0.5, 0);
        const hingeStrap = makeMesh(`tailgate_hinge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matIron);
        hingeStrap.position.set(sgn * (L.bedHalfW - 0.26 * S), 0.11 * S, -0.036 * S);
        const latchPin = makeMesh(`tailgate_latch_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.08 * S, 0.045 * S, 0.008 * S, 1, 2.4)), matBrass);
        latchPin.position.set(sgn * (L.bedHalfW - 0.07 * S), tgH - 0.08 * S, -0.01 * S);
        tailgateOffset.add(stile, hingeStrap, latchPin);
    }
    let tgMidSlat = null;
    for (let r = 0; r < 3; r++) {
        const tgSlat = makeMesh(`tailgate_slat_${r + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.12 * S, 0.145 * S, 0.036 * S, 0.008 * S, 1, 2.4)), r === 1 ? matPaint : matWood);
        tgSlat.position.set(0, (0.11 + r * 0.21) * S, -0.018 * S);
        tailgateOffset.add(tgSlat);
        if (r === 1) tgMidSlat = tgSlat;
    }
    if (tgMidSlat) {
        const smvPlate = makeMesh('smv_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matIron);
        smvPlate.position.set(0.36 * S, 0.32 * S, -0.046 * S);
        tailgateOffset.add(smvPlate);
        mountSurfaceDecal('smv_triangle_decal', smvPlate, matDecalSmv, [0.32 * S, 0.30 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tailgateOffset });
    }

    // 7. Rear Tail Lamps & Amber Side Clearance Markers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matIron);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.bedY - 0.04 * S, -L.bedHalfL - 0.03 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.bedY - 0.04 * S, -L.bedHalfL - 0.062 * S);
        chassisPivot.add(tlBezel, tlLens);

        for (const [mTag, mz] of [['f', L.bedHalfL - 0.24 * S], ['r', -L.bedHalfL + 0.24 * S]]) {
            const marker = makeMesh(`side_marker_${tag}_${mTag}`, makeRoundedBox(0.026 * S, 0.044 * S, 0.088 * S, 0.008 * S, 1, 2.6), matMarker, false);
            marker.position.set(sgn * (L.bedHalfW + 0.048 * S), L.bedY + 0.015 * S, mz);
            chassisPivot.add(marker);
        }
    }

    // 8. Hero Asymmetry: Under-Bed Farm Toolbox (+X Left) & Clipped Pitchfork (-X Right)
    const toolbox = markNamedPart(makeMesh('side_farm_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.56 * S, 0.016 * S, 2, 2.4)), matToolbox));
    toolbox.position.set(L.frameHalfW + 0.18 * S, L.frameY + 0.04 * S, 0.04 * S);
    const toolboxLatch = makeMesh('toolbox_brass_latch', makeRoundedBox(0.024 * S, 0.055 * S, 0.07 * S, 0.006 * S, 1, 2.4), matBrass);
    toolboxLatch.position.set(L.frameHalfW + 0.345 * S, L.frameY + 0.06 * S, 0.04 * S);
    chassisPivot.add(toolbox, toolboxLatch);

    const forkHandle = makeMesh('pitchfork_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 1.24 * S, 0.014 * S, 1, 2.4)), matWood);
    forkHandle.position.set(-L.bedHalfW - 0.055 * S, L.bedY + 0.44 * S, 0.16 * S);
    forkHandle.rotation.x = 0.06;
    const forkCollar = makeMesh('pitchfork_collar', makeRoundedBox(0.046 * S, 0.16 * S, 0.052 * S, 0.008 * S, 1, 2.4), matIron);
    forkCollar.position.set(-L.bedHalfW - 0.055 * S, L.bedY + 0.40 * S, -0.46 * S);
    chassisPivot.add(forkHandle, forkCollar);
    for (const ty of [-0.06 * S, 0, 0.06 * S]) {
        const tine = makeMesh(`pitchfork_tine_${ty > 0 ? 't' : ty < 0 ? 'b' : 'm'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.32 * S, 0.005 * S, 1, 2.4), matIron);
        tine.position.set(-L.bedHalfW - 0.055 * S, L.bedY + 0.40 * S + ty, -0.62 * S);
        chassisPivot.add(tine);
    }

    // 9. Structural Cargo Knob: Golden Hay Bale Stack & Hemp Tie-Down Ropes
    const addHayBale = (name, pos, rotY, altColor) => {
        const g = new THREE.Group();
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set((rand() - 0.5) * 0.03, rotY, (rand() - 0.5) * 0.03);
        const baleMesh = makeMesh(name, bakeConvexEdgeHighlight(makeRoundedBox(L.baleW, L.baleH, L.baleL, 0.078 * S, 2, 2.25)), altColor ? matHayShade : matHay);
        g.add(baleMesh);
        for (const tz of [-L.baleL * 0.24, L.baleL * 0.24]) {
            const band = makeMesh(`${name}_twine_${tz > 0 ? 'f' : 'r'}`, makeRoundedBox(L.baleW + 0.016 * S, L.baleH + 0.016 * S, 0.022 * S, 0.010 * S, 1, 2.4), matTwine);
            band.position.z = tz;
            g.add(band);
        }
        chassisPivot.add(g);
    };

    const baseBaleY = L.bedY + L.plankThick * 0.5 + L.baleH * 0.5 - 0.006 * S;
    let cargoSlot1Pos = [0, L.bedY + 0.05 * S, 0.45 * S];
    let cargoSlot2Pos = [0, L.bedY + 0.05 * S, -0.45 * S];

    if (hayLoadTier === 'empty') {
        for (let i = 0; i < 2; i++) {
            const wisp = makeMesh(`loose_straw_tuft_${i + 1}`, makeRoundedBox(0.46 * S, 0.045 * S, 0.34 * S, 0.020 * S, 1, 2.2), i === 0 ? matHay : matHayShade);
            wisp.position.set((i === 0 ? 0.34 : -0.28) * S, L.bedY + 0.035 * S, (i === 0 ? 0.52 : -0.48) * S);
            wisp.rotation.y = i === 0 ? 0.42 : -0.58;
            chassisPivot.add(wisp);
        }
    } else {
        const zRows = bedLength >= 4.0 ? [L.bedHalfL * 0.56, 0, -L.bedHalfL * 0.56] : [L.bedHalfL * 0.42, -L.bedHalfL * 0.42];
        let bIdx = 1;
        for (const bz of zRows) {
            for (const bx of [-0.43 * S, 0.43 * S]) {
                addHayBale(`hay_bale_bot_${bIdx}`, [bx, baseBaleY, bz], (rand() - 0.5) * 0.05, bIdx % 2 === 0);
                bIdx++;
            }
        }
        cargoSlot1Pos = [0, baseBaleY + L.baleH * 0.5 + 0.02 * S, zRows[0]];
        cargoSlot2Pos = [0, baseBaleY + L.baleH * 0.5 + 0.02 * S, zRows[zRows.length - 1]];

        if (hayLoadTier === 'full_stack') {
            const topBaleY = baseBaleY + L.baleH - 0.015 * S;
            const topZ = bedLength >= 4.0 ? [L.bedHalfL * 0.46, -0.02 * S, -L.bedHalfL * 0.50] : [L.bedHalfL * 0.34, -L.bedHalfL * 0.36];
            for (let i = 0; i < topZ.length; i++) {
                addHayBale(`hay_bale_top_${i + 1}`, [(i % 2 === 0 ? 0.05 : -0.06) * S, topBaleY, topZ[i]], (rand() - 0.5) * 0.09, i % 2 === 1);
            }
            const crownBaleY = topBaleY + L.baleH - 0.018 * S;
            addHayBale('hay_bale_crown', [-0.04 * S, crownBaleY, 0.08 * S], 0.14, false);
            cargoSlot1Pos = [-0.04 * S, crownBaleY + L.baleH * 0.5 + 0.02 * S, 0.08 * S];

            const ropeTopY = crownBaleY + L.baleH * 0.52;
            for (let r = 0; r < 2; r++) {
                const rz = r === 0 ? L.bedHalfL * 0.32 : -L.bedHalfL * 0.32;
                const ropeGeo = makeTaperedTube([
                    [-L.bedHalfW - 0.04 * S, L.bedY, rz],
                    [-L.bedHalfW + 0.04 * S, L.bedY + L.rackH + 0.04 * S, rz],
                    [-0.42 * S, ropeTopY - 0.06 * S, rz * 0.6],
                    [0, ropeTopY + 0.02 * S, rz * 0.45],
                    [0.42 * S, ropeTopY - 0.06 * S, rz * 0.6],
                    [L.bedHalfW - 0.04 * S, L.bedY + L.rackH + 0.04 * S, rz],
                    [L.bedHalfW + 0.04 * S, L.bedY, rz]
                ], 0.016 * S, 18, 6);
                chassisPivot.add(makeMesh(`cargo_tie_rope_${r + 1}`, ropeGeo, matTwine));
                ropeGeo.dispose();
            }
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.bedY + 0.40 * S, L.bedHalfL + 0.16 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, cargoSlot1Pos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, cargoSlot2Pos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(hitchPivot, { name: 'col_hitch_tongue', type: 'box', parentNode: hitchPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    if (sideRailLMesh) markNamedPart(sideRailLMesh);

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}