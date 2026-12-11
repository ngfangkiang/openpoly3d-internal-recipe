// Asset: magnet_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi U-shaped arcade horseshoe magnet pickup on a weighted iron cradle,
// brushed steel N/S poles, optional copper flux coils, central energy core & orbiting field ring.

export const meta = {
    id: 'magnet_pickup',
    name: 'Arcade Magnet Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'magnetic_powerup'],
    sceneTags: ['magnet', 'powerup', 'pickup', 'arcade', 'loot', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'cobalt_volt', 'emerald_flux', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasFluxCoils: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Arcade Magnet',
            values: { colorway: 'classic_red', accentColor: '', armHeight: 1.0, hasFluxCoils: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Magnet',
            values: { colorway: 'cobalt_volt', accentColor: '', armHeight: 0.85, hasFluxCoils: false, hasOrbitRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Supernova Flux Magnet',
            values: { colorway: 'solar_gold', accentColor: '', armHeight: 1.2, hasFluxCoils: true, hasOrbitRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overcharged Night Pulse',
            values: { colorway: 'cobalt_volt', accentColor: '#00E5FF', armHeight: 1.05, hasFluxCoils: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Coil Stripped',
            values: { colorway: 'emerald_flux', accentColor: '', armHeight: 0.9, hasFluxCoils: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['speed_boost_pickup', 'shield_orb_pickup', 'coin_multiplier_pickup', 'star_invincibility_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeLightningBoltGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'cobalt_volt', 'emerald_flux', 'solar_gold'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armHeight = clamp(options.armHeight, 0.8, 1.25, 1.0);
    const hasFluxCoils = options.hasFluxCoils !== undefined ? Boolean(options.hasFluxCoils) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armHeight, hasFluxCoils, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: colorway === 'solar_gold' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        classic_red: { body: '#D63646', brass: '#D8A648', core: '#00E5FF', iron: '#3A414A' },
        cobalt_volt: { body: '#2F6FD6', brass: '#C9B278', core: '#38F2FF', iron: '#343C47' },
        emerald_flux: { body: '#2E9E62', brass: '#D8A648', core: '#7BFF5A', iron: '#363E3A' },
        solar_gold: { body: '#E09B2D', brass: '#F0C75E', core: '#FF5E3A', iron: '#3E3834' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const coreHex = resolveHex(accentColor, pal.core);

    const halfSpan = 0.115 * S;
    const rArm = 0.042 * S;
    const barD = 0.076 * S;
    const plinthH = 0.040 * S;
    const archCenterY = plinthH + halfSpan + rArm - 0.008 * S;
    const armStraightH = 0.165 * armHeight * S;
    const poleSplitY = archCenterY + armStraightH * 0.44;
    const poleTopY = archCenterY + armStraightH;
    const poleH = poleTopY - poleSplitY;
    const coreY = poleTopY - 0.014 * S;
    const maxBodyOuterR = halfSpan + rArm + (hasFluxCoils ? 0.016 * S : 0.004 * S);
    const rOrbitRing = maxBodyOuterR + 0.040 * S;

    const L = strictLayout({
        S, armHeight, halfSpan, rArm, barD, plinthH, archCenterY,
        armStraightH, poleSplitY, poleTopY, poleH, coreY,
        maxBodyOuterR, rOrbitRing,
        rBezel: 0.036 * S,
        rBolt: 0.009 * S,
        rCore: 0.030 * S,
        rBead: 0.011 * S
    });

    const matBody = makeMat('mat_magnet_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matPole = makeMat('mat_magnet_pole', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_magnet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_magnet_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.74, metalness: 0.14, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_magnet_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCore = makeMat('mat_magnet_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRing = makeMat('mat_magnet_ring', 'glass_clear', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false,
        aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalGaugeMat = makeCanvasDecal('mat_magnet_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1C2430';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D8A648';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAG', cx, cy + h * 0.12, w * 0.65);
        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.04);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.36);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#114455', dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalBackMat = makeCanvasDecal('mat_magnet_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8A648';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.38, w * 0.72);
        ctx.fillStyle = '#D8A648';
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillText('9000 G', w * 0.5, h * 0.68, w * 0.72);
    }, { size: 256, transparent: false, roughness: 0.45, metalness: 0.25 });

    const makePoleLetterDecal = (letter, hexTint) => makeCanvasDecal(`mat_magnet_pole_${letter.toLowerCase()}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = hexTint;
        ctx.font = `900 ${Math.round(h * 0.76)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(letter, w * 0.5, h * 0.54, w * 0.80);
    }, { size: 128, roughness: 0.32, metalness: 0.15 });

    const decalNorthMat = makePoleLetterDecal('N', '#C93B4B');
    const decalSouthMat = makePoleLetterDecal('S', '#2F6FD6');

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_magnet_body) matByName.mat_magnet_body.color.set(p.body);
        if (matByName.mat_magnet_brass) matByName.mat_magnet_brass.color.set(p.brass);
        if (matByName.mat_magnet_iron) matByName.mat_magnet_iron.color.set(p.iron);
        if (matByName.mat_magnet_core) {
            matByName.mat_magnet_core.color.set(cHex);
            setDayEmissive(matByName.mat_magnet_core, cHex, 0.55);
            setNightEmissive(matByName.mat_magnet_core, cHex, 1.55);
        }
        if (matByName.mat_magnet_ring) {
            matByName.mat_magnet_ring.color.set(cHex);
            setDayEmissive(matByName.mat_magnet_ring, cHex, 0.35);
            setNightEmissive(matByName.mat_magnet_ring, cHex, 1.15);
        }
        if (matByName.mat_magnet_gauge_decal) {
            setNightEmissive(matByName.mat_magnet_gauge_decal, cHex, 0.85);
        }
    });

    // 1. Weighted Cradle Plinth (grounded cleanly at y = 0)
    const padGeo = makeRoundedBox(0.22 * S, 0.014 * S, 0.138 * S, 0.006 * S, 2, 2.3);
    const padMesh = makeMesh('magnet_base_pad', padGeo, matRubber);
    padMesh.position.set(0, 0.007 * S, 0);
    animGroup.add(markNamedPart(padMesh));
    padGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.195 * S, L.plinthH, 0.118 * S, 0.010 * S, 2, 2.3, 0.90));
    const cradleMesh = makeMesh('magnet_base_cradle', cradleGeo, matIron);
    cradleMesh.position.set(0, 0.012 * S + L.plinthH * 0.5, 0);
    animGroup.add(markNamedPart(cradleMesh));
    cradleGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.206 * S, 0.012 * S, 0.126 * S, 0.005 * S, 2, 2.3));
    const trimMesh = makeMesh('magnet_cradle_trim', trimGeo, matBrass);
    trimMesh.position.set(0, 0.024 * S, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.014 * S, 8);
    for (const [idx, bx, bz] of [
        [1, -0.078, 0.044], [2, 0.078, 0.044], [3, -0.078, -0.044], [4, 0.078, -0.044]
    ]) {
        const bolt = makeMesh(`magnet_cradle_bolt_${idx}`, boltGeo, matBrass);
        bolt.position.set(bx * S, L.plinthH + 0.012 * S, bz * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Primary U-Shaped Horseshoe Body
    const uPath = [];
    uPath.push([-L.halfSpan, L.poleSplitY + 0.010 * S, 0]);
    uPath.push([-L.halfSpan, L.archCenterY, 0]);
    const arcSteps = 14;
    for (let i = 1; i < arcSteps; i++) {
        const a = Math.PI + (i / arcSteps) * Math.PI;
        uPath.push([Math.cos(a) * L.halfSpan, L.archCenterY + Math.sin(a) * L.halfSpan, 0]);
    }
    uPath.push([L.halfSpan, L.archCenterY, 0]);
    uPath.push([L.halfSpan, L.poleSplitY + 0.010 * S, 0]);

    const bodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(uPath, L.rArm, 32, 12, {
        profile: 'rect',
        aspect: (L.barD * 0.5) / L.rArm,
        squareness: 0.72,
        normalHint: [0, 0, 1],
        capEnds: true
    }));
    const bodyMesh = makeMesh('magnet_body_arch', bodyGeo, matBody);
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // Central arch spine reinforcement & front gauge + back spec plate
    const archMidY = L.archCenterY - L.halfSpan;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.3));
    const frontRib = makeMesh('magnet_arch_rib_front', ribGeo, matIron);
    frontRib.position.set(0, archMidY + 0.004 * S, L.barD * 0.5 + 0.002 * S);
    animGroup.add(frontRib);

    const backPlate = makeMesh('magnet_back_plate', ribGeo, matIron);
    backPlate.position.set(0, archMidY + 0.004 * S, -(L.barD * 0.5 + 0.002 * S));
    animGroup.add(markNamedPart(backPlate));
    ribGeo.dispose();

    mountSurfaceDecal('magnet_back_decal', backPlate, decalBackMat, [0.072 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBezel, 0], [L.rBezel, 0.012 * S], [L.rBezel * 0.84, 0.016 * S], [0, 0.016 * S]
    ], 16));
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = makeMesh('magnet_gauge_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, archMidY + 0.004 * S, L.barD * 0.5 + 0.005 * S);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    mountSurfaceDecal('magnet_gauge_decal', bezelMesh, decalGaugeMat, [L.rBezel * 1.62, L.rBezel * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Brushed Steel Pole Tips, Brass Collars & Rivets
    const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rArm * 2.04, L.poleH, L.barD * 1.03, 0.008 * S, 2, 2.3));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rArm * 2.18, 0.018 * S, L.barD * 1.12, 0.006 * S, 2, 2.3));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rArm * 2.28, 0.022 * S, L.barD * 1.18, 0.006 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

    for (const [side, sx, decalMat] of [['l', -1, decalNorthMat], ['r', 1, decalSouthMat]]) {
        const px = sx * L.halfSpan;
        const poleMesh = makeMesh(`magnet_pole_${side}`, poleGeo, matPole);
        poleMesh.position.set(px, L.poleSplitY + L.poleH * 0.5, 0);
        animGroup.add(markNamedPart(poleMesh));

        const capMesh = makeMesh(`magnet_pole_cap_${side}`, capGeo, matPole);
        capMesh.position.set(px, L.poleTopY + 0.005 * S, 0);
        animGroup.add(capMesh);

        const collarMesh = makeMesh(`magnet_collar_${side}`, collarGeo, matBrass);
        collarMesh.position.set(px, L.poleSplitY, 0);
        animGroup.add(markNamedPart(collarMesh));

        for (const [rzIdx, rzSign] of [[1, 1], [2, -1]]) {
            const riv = makeMesh(`magnet_pole_rivet_${side}_${rzIdx}`, rivetGeo, matBrass);
            riv.position.set(px, L.poleSplitY + L.poleH * 0.24, rzSign * (L.barD * 0.52));
            animGroup.add(riv);
        }

        mountSurfaceDecal(`magnet_polarity_decal_${side}`, poleMesh, decalMat, [L.rArm * 1.25, L.rArm * 1.25], {
            face: '+z', offsetUV: [0, L.poleH * 0.14], surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    poleGeo.dispose();
    capGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    // 4. Optional Copper Induction Flux Coils & Side Terminals
    if (hasFluxCoils) {
        const coilH = (L.poleSplitY - L.archCenterY) * 0.72;
        const coilTurnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rArm * 2.34, 0.014 * S, L.barD * 1.22, 0.006 * S, 2, 2.4));
        const terminalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
        ], 10));

        for (const [side, sx] of [['l', -1], ['r', 1]]) {
            const px = sx * L.halfSpan;
            for (let t = 0; t < 3; t++) {
                const ty = L.archCenterY + coilH * (0.20 + t * 0.36);
                const turnMesh = makeMesh(`magnet_coil_${side}_${t + 1}`, coilTurnGeo, matBrass);
                turnMesh.position.set(px, ty, 0);
                animGroup.add(turnMesh);
            }
            const termMesh = makeMesh(`magnet_coil_terminal_${side}`, terminalGeo, matIron);
            termMesh.rotation.z = -sx * Math.PI * 0.5;
            termMesh.position.set(px + sx * (L.rArm * 1.05), L.archCenterY + coilH * 0.56, 0);
            animGroup.add(markNamedPart(termMesh));
        }
        coilTurnGeo.dispose();
        terminalGeo.dispose();
    }

    // 5. Energy Core Pivot & Magnetic Flux Arcs
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    });
    markNamedPart(corePivot);

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreMesh = makeMesh('magnet_energy_core', coreGeo, matCore, false);
    coreMesh.scale.set(0.85, 1.25, 0.85);
    coreMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    const gyroGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.005 * S, 8, 20);
    const gyroMesh = makeMesh('magnet_core_gyro', gyroGeo, matBrass, false);
    gyroMesh.rotation.set(Math.PI * 0.35, 0, Math.PI * 0.15);
    gyroMesh.userData.allowFloat = true;
    corePivot.add(gyroMesh);
    gyroGeo.dispose();

    const arcLeftGeo = makeLightningBoltGeo(
        [-L.halfSpan + L.rArm * 0.85, L.poleTopY - 0.010 * S, 0],
        [-L.rCore * 0.65, L.coreY + 0.008 * S, 0],
        { segments: 6, jaggedness: 0.016 * S, radius: 0.0045 * S, branches: 0, seed: 101 }
    );
    const arcLeftMesh = makeMesh('magnet_flux_arc_l', arcLeftGeo, matCore, false);
    arcLeftMesh.userData.allowFloat = true;
    animGroup.add(arcLeftMesh);
    arcLeftGeo.dispose();

    const arcRightGeo = makeLightningBoltGeo(
        [L.rCore * 0.65, L.coreY + 0.008 * S, 0],
        [L.halfSpan - L.rArm * 0.85, L.poleTopY - 0.010 * S, 0],
        { segments: 6, jaggedness: 0.016 * S, radius: 0.0045 * S, branches: 0, seed: 202 }
    );
    const arcRightMesh = makeMesh('magnet_flux_arc_r', arcRightGeo, matCore, false);
    arcRightMesh.userData.allowFloat = true;
    animGroup.add(arcRightMesh);
    arcRightGeo.dispose();

    // 6. Optional Orbiting Magnetic Field Ring (clearance >= maxBodyOuterR + 0.025 * S)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.archCenterY + L.armStraightH * 0.38, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        markNamedPart(ringPivot);

        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });
        const orbitGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.0065 * S, 10, 36);
        orbitGeo.rotateX(Math.PI * 0.5);
        const orbitMesh = makeMesh('magnet_orbit_ring', orbitGeo, matRing, false);
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(orbitMesh));
        orbitGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const bead = makeMesh(`magnet_orbit_bead_${i + 1}`, beadGeo, matCore, false);
            bead.position.set(Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing);
            bead.userData.allowFloat = true;
            ringOffset.add(bead);
        }
        beadGeo.dispose();
    }

    // 7. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.archCenterY + L.armStraightH * 0.25, 0], [0, 0, 0], {
        provides: 'pickup'
    });
    addAutoCollider(animGroup, {
        name: 'col_magnet_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}