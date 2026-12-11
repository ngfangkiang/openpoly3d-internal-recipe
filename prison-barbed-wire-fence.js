// Asset: prison_barbed_wire_fence | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m perimeter security fence with concrete Jersey curb, steel mesh bars, Y-arm barbed wire, concertina razor coil, and security rig.
export const meta = {
    id: 'prison_barbed_wire_fence',
    name: 'Prison Barbed Wire Fence',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['prison', 'fence', 'barbed_wire', 'security', 'modular', 'industrial', 'barrier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_iron', options: ['concrete_iron', 'rust_penitentiary', 'arctic_facility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barDensity: { type: 'number', group: 'proportion', default: 9, min: 7, max: 13, step: 2 },
        hasRazorCoil: { type: 'boolean', group: 'structure', default: true },
        hasSecurityRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Maximum Security Fence', values: { colorway: 'concrete_iron', accentColor: '', wallHeight: 3.0, barDensity: 9, hasRazorCoil: true, hasSecurityRig: true, nightMode: false } },
        compact_min: { label: 'Low Bare Perimeter', values: { colorway: 'concrete_iron', accentColor: '', wallHeight: 2.6, barDensity: 7, hasRazorCoil: false, hasSecurityRig: false, nightMode: false } },
        grand_max: { label: 'Tall Rusted Compound', values: { colorway: 'rust_penitentiary', accentColor: '', wallHeight: 3.4, barDensity: 13, hasRazorCoil: true, hasSecurityRig: true, nightMode: false } },
        night_or_state: { label: 'Lockdown Alert Night', values: { colorway: 'concrete_iron', accentColor: '#FF4D2E', wallHeight: 3.0, barDensity: 11, hasRazorCoil: true, hasSecurityRig: true, nightMode: true } },
        alt_silhouette: { label: 'Arctic Outpost Barrier', values: { colorway: 'arctic_facility', accentColor: '#00E5FF', wallHeight: 3.2, barDensity: 9, hasRazorCoil: true, hasSecurityRig: false, nightMode: false } }
    },
    relatedAssets: ['prison_watchtower_gate', 'prison_cell_door_wall', 'prison_searchlight_post', 'prison_concrete_guard_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_iron', 'rust_penitentiary', 'arctic_facility'], 'concrete_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barDensity = clampInt(options.barDensity, 7, 13, 9);
    const hasRazorCoil = options.hasRazorCoil !== undefined ? Boolean(options.hasRazorCoil) : true;
    const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barDensity, hasRazorCoil, hasSecurityRig, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_iron: {
            concrete: '#7A828E', curbTrim: '#525964', steel: '#3A414A',
            wire: '#B8C4D0', hazard: '#E6A82E', beacon: '#FF9E2C'
        },
        rust_penitentiary: {
            concrete: '#6F6A63', curbTrim: '#4E4944', steel: '#5B4134',
            wire: '#9EA7B0', hazard: '#D97B29', beacon: '#FF5E2B'
        },
        arctic_facility: {
            concrete: '#B8C6D4', curbTrim: '#6E7F91', steel: '#465463',
            wire: '#D4E0EC', hazard: '#E2B43B', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_iron;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH: 0.44,
        curbD: 0.34,
        curbCapH: 0.07,
        postX: 0.88,
        postW: 0.11,
        postTopY: wallHeight - 0.56,
        yArmH: 0.44,
        yArmSpreadZ: 0.32,
        railThick: 0.056,
        rBar: 0.015,
        rWire: 0.0055,
        rCoil: 0.21,
        rCoilWire: 0.0075,
        rBolt: 0.014,
        rBeacon: 0.052,
        barCount: barDensity
    });

    const smooth = roleProfile.smoothness || 2.5;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matCurbTrim = makeMat('mat_fence_curb_trim', 'stone_mineral', {
        color: pal.curbTrim, roughness: 0.84, metalness: 0.04,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_fence_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: weather, aoYRange: [0, L.wallH]
    });
    const matWire = makeMat('mat_fence_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#D8ECFA', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_fence_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_iron;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_curb_trim) matByName.mat_fence_curb_trim.color.set(p.curbTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_wire) matByName.mat_fence_wire.color.set(p.wire);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon) {
            matByName.mat_fence_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_fence_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_fence_beacon, bHex, 1.65);
        }
    });

    // 1. Primary Massing: Concrete Perimeter Curb (flush 2.000m mating faces on X)
    const curbBase = markNamedPart(makeMesh(
        'fence_curb_base',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: smooth, taper: 0.86, flatAxes: ['x'] }),
        matConcrete
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.curbCapH, L.curbD * 0.86, 0.012, 1, smooth)),
        matCurbTrim
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.008, 0);
    animGroup.add(curbCap);

    // Front & back recessed drainage / structural relief panels on the curb
    const curbRecessGeo = makeRecessedPanel(0.92, 0.22, 0.05, 0.04, 0.024, 0.008, { upAxis: '+z' });
    const curbReliefFront = makeMesh('curb_relief_front', curbRecessGeo, matCurbTrim);
    curbReliefFront.position.set(0, L.curbH * 0.48, L.curbD * 0.46);
    animGroup.add(curbReliefFront);
    const curbRecessBackGeo = makeRecessedPanel(0.92, 0.22, 0.05, 0.04, 0.024, 0.008, { upAxis: '-z' });
    const curbReliefBack = makeMesh('curb_relief_back', curbRecessBackGeo, matCurbTrim);
    curbReliefBack.position.set(0, L.curbH * 0.48, -L.curbD * 0.46);
    animGroup.add(curbReliefBack);
    curbRecessGeo.dispose();
    curbRecessBackGeo.dispose();

    // 2. Twin Steel Uprights, Base Flanges, Anchor Bolts & Post Caps
    const curbTopY = L.curbH + L.curbCapH - 0.008;
    const postH = L.postTopY - curbTopY + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014, 1, smooth));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.196, 0.032, 0.196, 0.008, 1, smooth));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.044, L.postW + 0.024, 0.010, 1, smooth));
    const yCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.088, L.postW + 0.036, 0.012, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const flange = markNamedPart(makeMesh(`post_flange_${tag}`, flangeGeo, matSteel));
        flange.position.set(px, curbTopY + 0.008, 0);
        animGroup.add(flange);

        for (let bx = -1; bx <= 1; bx += 2) {
            for (let bz = -1; bz <= 1; bz += 2) {
                const bolt = makeMesh(`post_bolt_${tag}_${bx > 0 ? 'a' : 'b'}${bz > 0 ? '1' : '2'}`, boltGeo, matWire);
                bolt.position.set(px + bx * 0.068, curbTopY + 0.026, bz * 0.068);
                animGroup.add(bolt);
            }
        }

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, curbTopY + postH * 0.5 - 0.01, 0);
        animGroup.add(post);

        const cap = makeMesh(`post_cap_${tag}`, capGeo, matCurbTrim);
        cap.position.set(px, L.postTopY + 0.018, 0);
        animGroup.add(cap);

        const yCollar = makeMesh(`post_y_collar_${tag}`, yCollarGeo, matSteel);
        yCollar.position.set(px, L.postTopY - 0.04, 0);
        animGroup.add(yCollar);

        // Y-shaped angled barbed-wire extension arms (front +Z and rear -Z)
        const armBase = [px, L.postTopY - 0.02, 0];
        const armFrontTip = [px, L.postTopY + L.yArmH, L.yArmSpreadZ];
        const armBackTip = [px, L.postTopY + L.yArmH, -L.yArmSpreadZ];

        markNamedPart(makeStrutBetween(`y_arm_front_${tag}`, armBase, armFrontTip, [0.026, 0.020], matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }));
        markNamedPart(makeStrutBetween(`y_arm_back_${tag}`, armBase, armBackTip, [0.026, 0.020], matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }));

        // Cross tie strut inside the Y-fork for structural rigidity
        makeStrutBetween(`y_arm_tie_${tag}`, [px, L.postTopY + L.yArmH * 0.42, L.yArmSpreadZ * 0.42], [px, L.postTopY + L.yArmH * 0.42, -L.yArmSpreadZ * 0.42], 0.014, matSteel, { embed: 0.015, radialSeg: 6, parent: animGroup });
    }
    postGeo.dispose();
    flangeGeo.dispose();
    boltGeo.dispose();
    capGeo.dispose();
    yCollarGeo.dispose();

    // 3. Horizontal Tension Rails (flush 2.000m on X for seamless tiling)
    const railBotY = curbTopY + 0.14;
    const railTopY = L.postTopY - 0.12;
    const railMidY = (railBotY + railTopY) * 0.5;
    const railGeo = makeRoundedBox(L.wallW, L.railThick, L.railThick * 1.15, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });

    for (const [rName, rY] of [['rail_bottom', railBotY], ['rail_middle', railMidY], ['rail_top', railTopY]]) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matSteel));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 4. Vertical Steel Security Bars & Offset Horizontal Stiffeners (zero crossing Z-fighting)
    const barH = railTopY - railBotY + 0.03;
    const barMidY = (railTopY + railBotY) * 0.5;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barH, 8);
    const innerSpanW = (L.postX - L.postW * 0.5) * 2 - 0.10;
    const barSpacing = innerSpanW / Math.max(1, L.barCount - 1);

    for (let i = 0; i < L.barCount; i++) {
        const bx = -innerSpanW * 0.5 + i * barSpacing;
        const bar = makeMesh(`fence_bar_${i + 1}`, barGeo, matWire);
        bar.position.set(bx, barMidY, 0);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const stiffenerGeo = makeRoundedBox(L.postX * 2 - L.postW + 0.04, 0.024, 0.014, 0.004, 1, smooth);
    const stiffLevels = [
        railBotY + (railMidY - railBotY) * 0.5,
        railMidY + (railTopY - railMidY) * 0.5
    ];
    for (let si = 0; si < stiffLevels.length; si++) {
        const stiff = makeMesh(`fence_stiffener_${si + 1}`, stiffenerGeo, matSteel);
        stiff.position.set(0, stiffLevels[si], 0.024);
        animGroup.add(stiff);
    }
    stiffenerGeo.dispose();

    // Rear Diagonal X-Brace Struts + Center Gusset (intentional back_34 depth)
    const braceZ = -0.032;
    makeStrutBetween('rear_brace_a', [-L.postX, railBotY, braceZ], [L.postX, railTopY, braceZ], 0.013, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('rear_brace_b', [L.postX, railBotY, braceZ - 0.016], [-L.postX, railTopY, braceZ - 0.016], 0.013, matSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    const gusset = markNamedPart(makeMesh('rear_brace_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.036, 0.008, 1, smooth)), matSteel));
    gusset.position.set(0, railMidY, braceZ - 0.008);
    animGroup.add(gusset);

    // 5. Tensioned Barbed-Wire Strands on Front & Rear Y-Arms
    const strandFracs = [0.36, 0.68, 0.96];
    const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.016, 0));
    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'front' : 'back';
        for (let si = 0; si < strandFracs.length; si++) {
            const frac = strandFracs[si];
            const sy = L.postTopY - 0.02 + L.yArmH * frac;
            const sz = sideSgn * L.yArmSpreadZ * frac;
            const pts = [
                [-0.990, sy, sz],
                [-0.45, sy - 0.014, sz],
                [0.0, sy - 0.020, sz],
                [0.45, sy - 0.014, sz],
                [0.990, sy, sz]
            ];
            const strandGeo = makeTaperedTube(pts, L.rWire, 14, 5, { profile: 'round', capEnds: true });
            const strand = makeMesh(`barbed_strand_${sideTag}_${si + 1}`, strandGeo, matWire);
            animGroup.add(strand);

            if (si === 2) {
                for (let bi = -2; bi <= 2; bi++) {
                    const barb = makeMesh(`strand_barb_${sideTag}_${bi + 3}`, barbGeo, matWire, false);
                    barb.position.set(bi * 0.34, sy - (bi === 0 ? 0.020 : 0.012), sz);
                    barb.rotation.set(bi * 0.7, bi * 0.5, 0.4);
                    animGroup.add(barb);
                }
            }
        }
    }

    // 6. Structure Knob 1: Concertina Razor Wire Coil nestled in Y-Cradle
    if (hasRazorCoil) {
        const coilCenterY = L.postTopY + L.yArmH * 0.62;
        const coilPts = [];
        const coilTurns = 6.5;
        const coilSteps = 78;
        const coilSpan = 1.90;
        for (let i = 0; i <= coilSteps; i++) {
            const t = i / coilSteps;
            const ang = t * coilTurns * Math.PI * 2;
            const cx = -coilSpan * 0.5 + t * coilSpan;
            const cy = coilCenterY + Math.sin(ang) * L.rCoil;
            const cz = Math.cos(ang) * (L.rCoil * 0.88);
            coilPts.push([cx, cy, cz]);
        }
        const coilGeo = makeTaperedTube(coilPts, L.rCoilWire, 78, 6, { profile: 'round', capEnds: true });
        const coilMesh = markNamedPart(makeMesh('razor_wire_coil', coilGeo, matWire));
        animGroup.add(coilMesh);

        const razorBladeGeo = makeFaceted(new THREE.OctahedronGeometry(0.024, 0));
        razorBladeGeo.scale(1.4, 0.45, 0.75);
        for (let ri = 0; ri < 14; ri++) {
            const t = (ri + 0.5) / 14;
            const ang = t * coilTurns * Math.PI * 2;
            const blade = makeMesh(`razor_blade_${ri + 1}`, razorBladeGeo, matWire, false);
            blade.position.set(
                -coilSpan * 0.5 + t * coilSpan,
                coilCenterY + Math.sin(ang) * L.rCoil,
                Math.cos(ang) * (L.rCoil * 0.88)
            );
            blade.rotation.set(ang, 0.4, Math.PI * 0.25);
            animGroup.add(blade);
        }
        razorBladeGeo.dispose();
    }
    barbGeo.dispose();

    // 7. Structure Knob 2: Security Warning Sign, Rear Junction Box & Overhead Warning Beacon
    if (hasSecurityRig) {
        const signW = 0.54;
        const signH = 0.30;
        const signY = railMidY + 0.18;
        const signPlate = markNamedPart(makeMesh(
            'security_sign_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022, 0.008, 1, smooth)),
            matHazard
        ));
        signPlate.position.set(0, signY, 0.036);
        animGroup.add(signPlate);

        const clampGeo = makeRoundedBox(0.034, 0.042, 0.056, 0.006, 1, smooth);
        for (const sgn of [-1, 1]) {
            const clampMesh = makeMesh(`sign_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matSteel);
            clampMesh.position.set(sgn * 0.18, signY, 0.016);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const signDecalMat = makeCanvasDecal('mat_security_sign_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#E6A82E';
            ctx.fillRect(10, 10, w - 20, h - 20);
            ctx.strokeStyle = '#1E2229';
            ctx.lineWidth = 12;
            ctx.strokeRect(18, 18, w - 36, h - 36);

            // Top hazard diagonal stripes
            ctx.save();
            ctx.beginPath();
            ctx.rect(24, 24, w - 48, 44);
            ctx.clip();
            ctx.fillStyle = '#1E2229';
            for (let sx = -40; sx < w + 40; sx += 44) {
                ctx.beginPath();
                ctx.moveTo(sx, 24);
                ctx.lineTo(sx + 22, 24);
                ctx.lineTo(sx + 2, 68);
                ctx.lineTo(sx - 20, 68);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();

            // Lightning icon + high-contrast warning text
            ctx.fillStyle = '#1E2229';
            ctx.beginPath();
            ctx.moveTo(78, 86);
            ctx.lineTo(54, 146);
            ctx.lineTo(74, 146);
            ctx.lineTo(62, 212);
            ctx.lineTo(106, 132);
            ctx.lineTo(84, 132);
            ctx.closePath();
            ctx.fill();

            ctx.font = 'bold 48px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('RESTRICTED', w * 0.58, 128, w * 0.68);
            ctx.fillStyle = '#B8251E';
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText('HIGH VOLTAGE', w * 0.58, 184, w * 0.66);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06, alphaTest: 0.25 });

        mountSurfaceDecal('security_sign_graphic', signPlate, signDecalMat, [signW * 0.92, signH * 0.90], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Rear armored junction box + conduit running up left post to overhead beacon
        const jBox = markNamedPart(makeMesh(
            'security_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.09, 0.012, 1, smooth)),
            matSteel
        ));
        jBox.position.set(L.postX - 0.12, railMidY - 0.14, -0.068);
        animGroup.add(jBox);

        const jLed = makeMesh('junction_status_led', new THREE.CylinderGeometry(0.012, 0.012, 0.012, 8), matBeacon, false);
        jLed.rotation.x = Math.PI * 0.5;
        jLed.position.set(L.postX - 0.12, railMidY - 0.08, -0.114);
        animGroup.add(jLed);

        const conduitPts = [
            [L.postX - 0.10, railMidY - 0.04, -0.065],
            [L.postX - 0.075, railMidY + 0.12, -0.065],
            [L.postX - 0.075, L.postTopY - 0.02, -0.065],
            [L.postX, L.postTopY + 0.04, 0]
        ];
        const conduit = makeMesh('security_conduit', makeTaperedTube(conduitPts, 0.014, 16, 6, { capEnds: true }), matCurbTrim);
        animGroup.add(conduit);

        // Overhead security strobe beacon atop left post
        const beaconBaseY = L.postTopY + 0.04;
        const beaconHousing = markNamedPart(makeMesh(
            'security_beacon_housing',
            new THREE.CylinderGeometry(L.rBeacon * 1.08, L.rBeacon * 1.18, 0.055, 12),
            matSteel
        ));
        beaconHousing.position.set(L.postX, beaconBaseY + 0.022, 0);
        animGroup.add(beaconHousing);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_core',
            new THREE.CylinderGeometry(L.rBeacon * 0.62, L.rBeacon * 0.68, 0.075, 10),
            matBeacon,
            false
        ));
        beaconCore.position.set(L.postX, beaconBaseY + 0.078, 0);
        animGroup.add(beaconCore);

        const beaconDome = makeMesh(
            'security_beacon_dome',
            new THREE.CylinderGeometry(L.rBeacon * 0.88, L.rBeacon * 0.96, 0.095, 12),
            matGlass,
            false
        );
        beaconDome.position.set(L.postX, beaconBaseY + 0.088, 0);
        animGroup.add(beaconDome);

        const beaconCap = makeMesh(
            'security_beacon_cap',
            new THREE.CylinderGeometry(L.rBeacon * 0.72, L.rBeacon * 0.92, 0.022, 12),
            matSteel
        );
        beaconCap.position.set(L.postX, beaconBaseY + 0.142, 0);
        animGroup.add(beaconCap);
    }

    // 8. Modular 2.0m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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