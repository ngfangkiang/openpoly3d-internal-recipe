// Asset: surgical_forceps | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated locking hemostatic forceps with box-lock hinge, serrated jaws, ratchet catch, and optional silicone cushions.

export const meta = {
    id: 'surgical_forceps',
    name: 'Surgical Hemostatic Forceps',
    pack: 'hospital_clinic',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'articulated_clamp', 'precision_grip'],
    sceneTags: ['forceps', 'surgical', 'medical', 'hospital', 'clinic', 'tool', 'hemostat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'titanium_gold', 'surgical_obsidian'] },
        jawStyle: { type: 'select', group: 'structure', default: 'curved', options: ['curved', 'straight'] },
        hasRingCushions: { type: 'boolean', group: 'structure', default: true },
        jawLength: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.22, step: 0.02 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Curved Kelly Hemostat', values: { colorway: 'clinical_steel', jawStyle: 'curved', hasRingCushions: true, jawLength: 0.18, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mosquito Clamp', values: { colorway: 'clinical_steel', jawStyle: 'straight', hasRingCushions: false, jawLength: 0.14, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Gold Vascular Clamp', values: { colorway: 'titanium_gold', jawStyle: 'curved', hasRingCushions: true, jawLength: 0.22, openAmount: 0.75, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Sterile Night-Op Forceps', values: { colorway: 'surgical_obsidian', jawStyle: 'curved', hasRingCushions: true, jawLength: 0.19, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Straight Titanium Forceps', values: { colorway: 'titanium_gold', jawStyle: 'straight', hasRingCushions: true, jawLength: 0.16, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['surgical_scalpel', 'sterile_instrument_tray', 'medical_syringe', 'hospital_iv_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_steel', 'titanium_gold', 'surgical_obsidian'], 'clinical_steel');
    const jawStyle = pick(options.jawStyle, ['curved', 'straight'], 'curved');
    const hasRingCushions = options.hasRingCushions !== undefined ? Boolean(options.hasRingCushions) : true;
    const jawLength = clamp(options.jawLength, 0.14, 0.22, 0.18);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, jawStyle, hasRingCushions, jawLength, openAmount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });
    const isCurved = jawStyle === 'curved';

    const PALETTES = {
        clinical_steel: { steel: '#DCE4EC', trim: '#9AA8B8', dark: '#3A434E', cushion: '#2A8F9D', glow: '#00E5FF' },
        titanium_gold: { steel: '#C8D3DF', trim: '#D4A24C', dark: '#383C44', cushion: '#C93B4B', glow: '#FF9E2C' },
        surgical_obsidian: { steel: '#4D5664', trim: '#8B98A8', dark: '#232830', cushion: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_steel;

    const L = strictLayout({
        S,
        hingeY: 0.075 * S,
        jawLen: jawLength * S,
        shankLen: 0.175 * S,
        rBoxLock: 0.025 * S,
        boxHalfX: 0.015 * S,
        lapOffX: 0.006 * S,
        lapThickX: 0.0085 * S,
        rPin: 0.014 * S,
        rRing: 0.036 * S,
        rRingTube: 0.0075 * S,
        curveTipX: (isCurved ? 0.028 : 0.0) * S,
        openRad: openAmount * 0.32
    });

    const matSteel = makeMat('mat_forceps_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_forceps_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_forceps_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matCushion = makeMat('mat_forceps_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_forceps_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
        if (matByName.mat_forceps_steel) matByName.mat_forceps_steel.color.set(p.steel);
        if (matByName.mat_forceps_trim) matByName.mat_forceps_trim.color.set(p.trim);
        if (matByName.mat_forceps_dark) matByName.mat_forceps_dark.color.set(p.dark);
        if (matByName.mat_forceps_cushion) matByName.mat_forceps_cushion.color.set(p.cushion);
        if (matByName.mat_forceps_glow) {
            matByName.mat_forceps_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_forceps_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_forceps_glow, p.glow, 1.45);
        }
    });

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.boxHalfX], [L.rBoxLock * 0.86, -L.boxHalfX], [L.rBoxLock, -L.boxHalfX * 0.72],
        [L.rBoxLock, L.boxHalfX * 0.72], [L.rBoxLock * 0.86, L.boxHalfX], [0, L.boxHalfX]
    ], 16), 0.12);
    const boxLockBarrel = markNamedPart(makeMesh('forceps_box_lock_barrel', barrelGeo, matTrim));
    boxLockBarrel.position.set(0, L.hingeY, 0);
    boxLockBarrel.rotation.z = -Math.PI * 0.5;
    animGroup.add(boxLockBarrel);
    barrelGeo.dispose();

    const pinCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPin, 0], [L.rPin * 0.96, 0.004 * S], [L.rPin * 0.74, 0.007 * S], [0, 0.008 * S]
    ], 14), 0.14);
    const bezelGeo = new THREE.TorusGeometry(L.rPin * 1.18, 0.0024 * S, 6, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cap = markNamedPart(makeMesh(`forceps_pivot_cap_${tag}`, pinCapGeo, matDark));
        cap.position.set(sx * (L.boxHalfX - 0.001 * S), L.hingeY, 0);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);

        const bezel = makeMesh(`forceps_pivot_bezel_${tag}`, bezelGeo, matSteel);
        bezel.position.set(sx * (L.boxHalfX + 0.001 * S), L.hingeY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    pinCapGeo.dispose();
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const glowRingGeo = new THREE.TorusGeometry(L.rPin * 0.72, 0.0022 * S, 6, 16);
    for (const sx of [-1, 1]) {
        const gRing = makeMesh(`forceps_sterile_led_${sx > 0 ? 'l' : 'r'}`, glowRingGeo, matGlow, false);
        gRing.position.set(sx * (L.boxHalfX + 0.0068 * S), 0, 0);
        gRing.rotation.y = Math.PI * 0.5;
        corePivot.add(gRing);
    }
    glowRingGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_forceps_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('316L', w * 0.5, h * 0.44, w * 0.72);
        ctx2d.fillStyle = pal.glow;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STERILE', w * 0.5, h * 0.68, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('forceps_grade_badge', boxLockBarrel, specDecalMat, [L.rBoxLock * 1.48, L.rBoxLock * 1.48], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.0045 * S, 0.005 * S, 0.0014 * S, 1, 2.5));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.5));
    const ratchetToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0065 * S, 0.006 * S, 0.0055 * S, 0.0015 * S, 1, 2.5));
    const cushionCollarGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rRingTube * 1.56, -0.004 * S], [L.rRingTube * 1.56, 0.004 * S], [0, 0.004 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'a' : 'b';
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, animGroup, [0, L.hingeY, 0], {
            role: 'clamp_jaw', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: sgn > 0 ? [0, 28] : [-28, 0] },
            defaultOpenRatio: openAmount
        }));
        const armHost = makeOffsetGroup(armPivot, `arm_${tag}_open_offset`, { rot: [sgn * L.openRad, 0, 0] });

        const lapCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lapThickX, L.rBoxLock * 1.92, L.rBoxLock * 1.52, 0.004 * S, 2, 2.5));
        const lapCheek = makeMesh(`forceps_lap_${tag}`, lapCheekGeo, matSteel);
        lapCheek.position.set(sgn * L.lapOffX, 0, 0);
        armHost.add(lapCheek);
        lapCheekGeo.dispose();

        const jawPts = [
            [sgn * L.lapOffX * 0.45, 0.006 * S, sgn * 0.0115 * S],
            [L.curveTipX * 0.14, L.jawLen * 0.34, sgn * 0.0095 * S],
            [L.curveTipX * 0.52, L.jawLen * 0.68, sgn * 0.0072 * S],
            [L.curveTipX, L.jawLen, sgn * 0.0050 * S]
        ];
        const jawGeo = bakeConvexEdgeHighlight(makeTaperedTube(jawPts, [
            0.0135 * S, 0.0112 * S, 0.0086 * S, 0.0052 * S
        ], 16, 10, { profile: 'd_trim', dFlat: 0.72, aspect: 1.15, normalHint: [0, 0, sgn] }), 0.14);
        const jawMesh = markNamedPart(makeMesh(`forceps_jaw_${tag}`, jawGeo, matSteel));
        armHost.add(jawMesh);
        jawGeo.dispose();

        const tipPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.014 * S, 0.0075 * S, 0.0032 * S, 2, 2.5));
        const tipPad = makeMesh(`forceps_jaw_tip_${tag}`, tipPadGeo, matTrim);
        tipPad.position.set(L.curveTipX, L.jawLen - 0.004 * S, sgn * 0.0050 * S);
        armHost.add(tipPad);
        tipPadGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const u = 0.22 + i * 0.145;
            const xOff = L.curveTipX * (u * u);
            const zOff = sgn * (0.0045 - u * 0.0014) * S;
            const tooth = makeMesh(`forceps_tooth_${tag}_${i}`, toothGeo, matDark);
            tooth.position.set(xOff, L.jawLen * u, zOff);
            armHost.add(tooth);
        }

        const shankPts = [
            [sgn * L.lapOffX, -0.004 * S, 0],
            [sgn * L.lapOffX * 0.35, -L.shankLen * 0.24, -sgn * 0.018 * S],
            [0, -L.shankLen * 0.64, -sgn * 0.025 * S],
            [0, -L.shankLen, -sgn * 0.030 * S]
        ];
        const shankGeo = bakeConvexEdgeHighlight(makeTaperedTube(shankPts, [
            0.0128 * S, 0.0102 * S, 0.0094 * S, 0.0108 * S
        ], 14, 10, { profile: 'rect', aspect: 0.86, squareness: 0.55, normalHint: [0, 0, -sgn] }), 0.12);
        const shankMesh = markNamedPart(makeMesh(`forceps_shank_${tag}`, shankGeo, matSteel));
        armHost.add(shankMesh);
        shankGeo.dispose();

        const bolster = makeMesh(`forceps_bolster_${tag}`, bolsterGeo, matTrim);
        bolster.position.set(0, -L.shankLen - 0.004 * S, -sgn * 0.030 * S);
        armHost.add(bolster);

        const ratchetY = -L.shankLen * 0.78;
        const ratchetBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0068 * S, 0.011 * S, 0.036 * S, 0.0025 * S, 2, 2.5));
        const ratchetBar = markNamedPart(makeMesh(`forceps_ratchet_bar_${tag}`, ratchetBarGeo, matTrim));
        ratchetBar.position.set(sgn * 0.0055 * S, ratchetY, -sgn * 0.011 * S);
        armHost.add(ratchetBar);
        ratchetBarGeo.dispose();

        for (let t = 0; t < 2; t++) {
            const rTooth = makeMesh(`forceps_ratchet_tooth_${tag}_${t}`, ratchetToothGeo, matDark);
            rTooth.position.set(sgn * 0.0055 * S, ratchetY + (sgn > 0 ? 0.0055 : -0.0055) * S, sgn * (0.001 + t * 0.008) * S);
            armHost.add(rTooth);
        }

        const ringCenterY = -L.shankLen - L.rRing * 0.88;
        const ringCenterZ = -sgn * (0.030 * S + L.rRing * 0.72);
        const ringPts = [];
        const ringSegs = 16;
        for (let k = 0; k < ringSegs; k++) {
            const ang = (k / ringSegs) * Math.PI * 2;
            ringPts.push([
                0,
                ringCenterY + Math.cos(ang) * L.rRing * 1.12,
                ringCenterZ + Math.sin(ang) * L.rRing * 0.90
            ]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 20, 10, { closed: true, profile: 'round' }), 0.14);
        const ringMesh = markNamedPart(makeMesh(`forceps_ring_${tag}`, ringGeo, matSteel));
        armHost.add(ringMesh);
        ringGeo.dispose();

        if (hasRingCushions) {
            const cushPts = [];
            const startAng = sgn > 0 ? Math.PI * 0.55 : -Math.PI * 0.55;
            const endAng = sgn > 0 ? Math.PI * 1.68 : -Math.PI * 1.68;
            for (let c = 0; c <= 10; c++) {
                const a = startAng + (endAng - startAng) * (c / 10);
                cushPts.push([
                    0,
                    ringCenterY + Math.cos(a) * L.rRing * 1.12,
                    ringCenterZ + Math.sin(a) * L.rRing * 0.90
                ]);
            }
            const cushGeo = makeTaperedTube(cushPts, L.rRingTube * 1.44, 14, 10, { profile: 'round', capEnds: true });
            const cushMesh = markNamedPart(makeMesh(`forceps_ring_cushion_${tag}`, cushGeo, matCushion));
            armHost.add(cushMesh);
            cushGeo.dispose();

            for (const [idx, endPt] of [cushPts[0], cushPts[cushPts.length - 1]].entries()) {
                const col = makeMesh(`forceps_cushion_collar_${tag}_${idx}`, cushionCollarGeo, matTrim);
                col.position.set(endPt[0], endPt[1], endPt[2]);
                col.rotation.x = Math.PI * 0.5;
                armHost.add(col);
            }
        }
    }

    toothGeo.dispose();
    bolsterGeo.dispose();
    ratchetToothGeo.dispose();
    cushionCollarGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [L.curveTipX, L.hingeY + L.jawLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_forceps_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}