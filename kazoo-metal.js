// Asset: kazoo_metal | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Classic stamped-metal submarine kazoo showcase with knurled resonator turret, parchment membrane, and optional walnut display cradle.
export const meta = {
    id: 'kazoo_metal',
    name: 'Classic Metal Kazoo',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'removable_cap'],
    sceneTags: ['kazoo', 'metal', 'brass', 'music', 'instrument', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_brass', options: ['classic_brass', 'chrome_silver', 'crimson_enamel', 'vintage_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        turretHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasLanyardLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Brass Showcase',
            values: { colorway: 'classic_brass', accentColor: '', turretHeight: 1.0, hasDisplayStand: true, hasLanyardLoop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Chrome Kazoo',
            values: { colorway: 'chrome_silver', accentColor: '', turretHeight: 0.85, hasDisplayStand: false, hasLanyardLoop: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Copper Collector',
            values: { colorway: 'vintage_copper', accentColor: '', turretHeight: 1.2, hasDisplayStand: true, hasLanyardLoop: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Stage Neon Kazoo',
            values: { colorway: 'crimson_enamel', accentColor: '#00E5FF', turretHeight: 1.05, hasDisplayStand: true, hasLanyardLoop: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Handheld Lanyard Edition',
            values: { colorway: 'crimson_enamel', accentColor: '#FF9E2C', turretHeight: 0.95, hasDisplayStand: false, hasLanyardLoop: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pocket_harmonica_metal', 'retro_studio_microphone', 'brass_tuning_fork', 'artisan_metronome_wood'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_brass', 'chrome_silver', 'crimson_enamel', 'vintage_copper'], 'classic_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const turretHeight = clamp(options.turretHeight, 0.8, 1.25, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasLanyardLoop = options.hasLanyardLoop !== undefined ? Boolean(options.hasLanyardLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, turretHeight, hasDisplayStand, hasLanyardLoop, nightMode, scale: S });

    const PALETTES = {
        classic_brass: { body: '#D4A24C', trim: '#E8C574', wood: '#6E4726', felt: '#8C2D3B', glow: '#FF9E2C', lanyard: '#5A3A22' },
        chrome_silver: { body: '#C4CFD9', trim: '#E4ECF2', wood: '#3A414A', felt: '#2F6FD6', glow: '#00E5FF', lanyard: '#3A414A' },
        crimson_enamel: { body: '#C93B4B', trim: '#D4A24C', wood: '#4A3326', felt: '#2E333B', glow: '#00E5FF', lanyard: '#2E333B' },
        vintage_copper: { body: '#C2744A', trim: '#D9A76A', wood: '#5A3820', felt: '#2E6F40', glow: '#FF9E2C', lanyard: '#6E4726' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bodyLen = 1.12 * S;
    const bodyHalfLen = bodyLen * 0.5;
    const plinthH = 0.13 * S;
    const bodyBaseY = hasDisplayStand ? (plinthH + 0.18 * S) : (0.125 * S);
    const turretU = 0.36;
    const turretX = -bodyHalfLen + turretU * bodyLen;
    const turretH = 0.095 * S * turretHeight;
    const rTurret = 0.112 * S;
    const rCap = 0.124 * S;
    const capH = 0.046 * S;
    const rCapTop = 0.102 * S;

    const L = strictLayout({
        S,
        bodyLen,
        bodyHalfLen,
        bodyBaseY,
        plinthW: 0.94 * S,
        plinthH,
        plinthD: 0.48 * S,
        turretU,
        turretX,
        turretH,
        rTurret,
        rCap,
        capH,
        rCapTop,
        hasDisplayStand,
        hasLanyardLoop
    });

    const evalBodySection = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const x = -L.bodyHalfLen + t * L.bodyLen;
        let ry;
        let rz;
        let yOff;
        if (t < 0.36) {
            const k = t / 0.36;
            const s = k * k * (3 - 2 * k);
            ry = (0.048 + 0.064 * s) * S;
            rz = (0.138 - 0.008 * s) * S;
            yOff = (0.006 + 0.016 * s) * S;
        } else {
            const k = (t - 0.36) / 0.64;
            const s = k * k * (3 - 2 * k);
            ry = (0.112 - 0.060 * s) * S;
            rz = (0.130 - 0.074 * s) * S;
            yOff = (0.022 - 0.018 * s) * S;
        }
        return { x, y: L.bodyBaseY + yOff, ry, rz };
    };

    const matBody = makeMat('mat_kazoo_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.45, microKind: 'metal'
    });
    const matTrim = makeMat('mat_kazoo_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matInnerDark = makeMat('mat_kazoo_bore', 'secondary_trim', {
        color: '#1E2229', roughness: 0.78, metalness: 0.12
    });
    const matRubber = makeMat('mat_kazoo_rubber', 'secondary_trim', {
        color: '#262B33', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMembrane = makeMat('mat_kazoo_membrane', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matWood = makeMat('mat_kazoo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matFelt = makeMat('mat_kazoo_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLanyard = makeMat('mat_kazoo_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGlow = makeMat('mat_kazoo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kazoo_body) matByName.mat_kazoo_body.color.set(p.body);
        if (matByName.mat_kazoo_trim) matByName.mat_kazoo_trim.color.set(p.trim);
        if (matByName.mat_kazoo_wood) matByName.mat_kazoo_wood.color.set(p.wood);
        if (matByName.mat_kazoo_felt) matByName.mat_kazoo_felt.color.set(p.felt);
        if (matByName.mat_kazoo_lanyard) matByName.mat_kazoo_lanyard.color.set(p.lanyard);
        if (matByName.mat_kazoo_glow) {
            matByName.mat_kazoo_glow.color.set(g);
            setDayEmissive(matByName.mat_kazoo_glow, g, 0.22);
            setNightEmissive(matByName.mat_kazoo_glow, g, 1.45);
        }
    });

    // Primary Submarine Hull (Loft along +X)
    const bodyPath = [];
    const bodyStations = [];
    const stationUs = [0.0, 0.08, 0.20, 0.36, 0.54, 0.72, 0.88, 1.0];
    for (const u of stationUs) {
        const sec = evalBodySection(u);
        bodyPath.push([sec.x, sec.y, 0]);
        bodyStations.push({ t: u, profile: 'circle', scaleX: sec.ry, scaleY: sec.rz });
    }
    const bodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(28, 16),
        radialSeg: lodSeg(24, 14),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    }), 0.08);
    const bodyMesh = markNamedPart(makeMesh('kazoo_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);

    // Rolled Mouthpiece Rim (-X) & Recessed Bore
    const mouthSec = evalBodySection(0.0);
    const mouthLoop = [];
    const loopSegs = lodSeg(20, 12);
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        mouthLoop.push([
            mouthSec.x + 0.004 * S,
            mouthSec.y + Math.sin(a) * (mouthSec.ry + 0.006 * S),
            Math.cos(a) * (mouthSec.rz + 0.006 * S)
        ]);
    }
    const mouthRim = markNamedPart(makeMesh('kazoo_mouthpiece_rim', makeTaperedTube(mouthLoop, 0.015 * S, loopSegs, 8, { closed: true }), matTrim));
    animGroup.add(mouthRim);

    const boreGeoM = makeLatheProfile([
        [0, 0], [0.84, 0], [0.88, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(16, 10), [mouthSec.ry, 1, mouthSec.rz]);
    const mouthBore = makeMesh('kazoo_mouthpiece_bore', boreGeoM, matInnerDark);
    mouthBore.rotation.z = Math.PI * 0.5;
    mouthBore.position.set(mouthSec.x - 0.003 * S, mouthSec.y, 0);
    animGroup.add(mouthBore);

    // Rolled Tail Exhaust Rim (+X) & Recessed Bore
    const tailSec = evalBodySection(1.0);
    const tailLoop = [];
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        tailLoop.push([
            tailSec.x - 0.004 * S,
            tailSec.y + Math.sin(a) * (tailSec.ry + 0.005 * S),
            Math.cos(a) * (tailSec.rz + 0.005 * S)
        ]);
    }
    const tailRim = markNamedPart(makeMesh('kazoo_tail_rim', makeTaperedTube(tailLoop, 0.013 * S, loopSegs, 8, { closed: true }), matTrim));
    animGroup.add(tailRim);

    const boreGeoT = makeLatheProfile([
        [0, 0], [0.80, 0], [0.84, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(16, 10), [tailSec.ry, 1, tailSec.rz]);
    const tailBore = makeMesh('kazoo_tail_bore', boreGeoT, matInnerDark);
    tailBore.rotation.z = -Math.PI * 0.5;
    tailBore.position.set(tailSec.x + 0.003 * S, tailSec.y, 0);
    animGroup.add(tailBore);

    // Stamped Crimped Side Seams (+Z and -Z) + Pressed Acoustic Fluting Ribs
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const seamPts = [];
        for (let i = 0; i <= 14; i++) {
            const sec = evalBodySection(0.03 + (i / 14) * 0.94);
            seamPts.push([sec.x, sec.y, sz * (sec.rz - 0.002 * S)]);
        }
        const seamMesh = makeMesh(`kazoo_seam_bead_${tag}`, makeTaperedTube(seamPts, 0.011 * S, lodSeg(20, 12), 8, { profile: 'd_trim', normalHint: [0, 0, sz] }), matTrim);
        animGroup.add(seamMesh);

        for (const [ri, yFrac] of [0.42, -0.42].entries()) {
            const ribPts = [];
            for (let i = 0; i <= 10; i++) {
                const u = 0.14 + (i / 10) * 0.70;
                const sec = evalBodySection(u);
                const zSurf = Math.sqrt(Math.max(0.05, 1 - yFrac * yFrac)) * sec.rz;
                ribPts.push([sec.x, sec.y + yFrac * sec.ry, sz * (zSurf - 0.003 * S)]);
            }
            const ribMesh = makeMesh(`kazoo_flute_${tag}_${ri}`, makeTaperedTube(ribPts, 0.0085 * S, lodSeg(14, 8), 6), matTrim);
            animGroup.add(ribMesh);
        }
    }

    // Ventral Pressed Stiffening Keel Rib (Underbelly Detail)
    const keelPts = [];
    for (let i = 0; i <= 10; i++) {
        const sec = evalBodySection(0.18 + (i / 10) * 0.64);
        keelPts.push([sec.x, sec.y - sec.ry + 0.004 * S, 0]);
    }
    const keelMesh = makeMesh('kazoo_ventral_keel', makeTaperedTube(keelPts, 0.013 * S, lodSeg(14, 8), 8, { profile: 'd_trim', normalHint: [0, -1, 0] }), matTrim);
    animGroup.add(keelMesh);

    // Side Stamped Maker Medallions (Front +Z and Rear -Z)
    const matStampDecal = makeCanvasDecal('mat_kazoo_stamp_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B2814';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3B2814';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORIGINAL METAL KAZOO', w * 0.5, h * 0.40, w - 56);
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('NO. 1923 · MK-I', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.35 });

    const stampSec = evalBodySection(0.58);
    for (const sz of [1, -1]) {
        const plateHost = makeMesh(`kazoo_maker_plate_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.22 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.5), matTrim);
        plateHost.position.set(stampSec.x, stampSec.y, sz * (stampSec.rz - 0.004 * S));
        plateHost.rotation.y = sz > 0 ? -0.09 : Math.PI + 0.09;
        animGroup.add(plateHost);
        mountSurfaceDecal(`kazoo_maker_decal_${sz > 0 ? 'f' : 'b'}`, plateHost, matStampDecal, [0.19 * S, 0.054 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
        });
    }

    // Secondary Resonator Turret Chimney, Threaded Collar & Membrane
    const turretSec = evalBodySection(L.turretU);
    const turretBaseY = turretSec.y + turretSec.ry * 0.35;
    const turretSeatY = turretSec.y + turretSec.ry + L.turretH;

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rTurret * 1.18, 0],
        [L.rTurret * 1.16, 0.022 * S],
        [L.rTurret * 1.04, 0.044 * S],
        [L.rTurret * 1.00, (turretSeatY - turretBaseY) - 0.012 * S],
        [L.rTurret * 0.94, turretSeatY - turretBaseY],
        [0, turretSeatY - turretBaseY]
    ], lodSeg(24, 14));
    const turretCollar = markNamedPart(makeMesh('kazoo_turret_collar', collarGeo, matBody));
    turretCollar.position.set(L.turretX, turretBaseY, 0);
    animGroup.add(turretCollar);

    const threadGeo = new THREE.TorusGeometry(L.rTurret * 1.01, 0.0075 * S, 8, lodSeg(24, 14));
    for (let ti = 0; ti < 2; ti++) {
        const threadRing = makeMesh(`kazoo_turret_thread_${ti}`, threadGeo, matTrim);
        threadRing.rotation.x = Math.PI * 0.5;
        threadRing.position.set(L.turretX, turretSeatY - (0.024 + ti * 0.022) * S, 0);
        animGroup.add(threadRing);
    }
    threadGeo.dispose();

    // Rubber O-Ring Gasket & Vibrating Parchment Membrane
    const gasketGeo = new THREE.TorusGeometry(L.rTurret * 0.88, 0.009 * S, 8, lodSeg(20, 12));
    const gasketMesh = makeMesh('kazoo_membrane_gasket', gasketGeo, matRubber);
    gasketMesh.rotation.x = Math.PI * 0.5;
    gasketMesh.position.set(L.turretX, turretSeatY + 0.003 * S, 0);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const membraneGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 0.84, 0], [L.rTurret * 0.84, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(20, 12));
    const membraneMesh = markNamedPart(makeMesh('kazoo_membrane_disc', membraneGeo, matMembrane));
    membraneMesh.position.set(L.turretX, turretSeatY - 0.002 * S, 0);
    animGroup.add(membraneMesh);

    // Subtle Emissive Acoustic Ring (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.turretX, turretSeatY - 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const glowRingGeo = new THREE.TorusGeometry(L.rTurret * 1.03, 0.0065 * S, 8, lodSeg(24, 14));
    const glowRingMesh = makeMesh('kazoo_acoustic_ring', glowRingGeo, matGlow, false);
    glowRingMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(glowRingMesh);
    glowRingGeo.dispose();

    // Removable Knurled Turret Screw-Cap (turret_cap_pivot -> turret_cap_offset)
    const turretCapPivot = markNamedPart(mountPivotAtLocal('turret_cap_pivot', animGroup, [L.turretX, turretSeatY, 0], {
        role: 'lid_hinge', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.12 * S] }, defaultOpenRatio: 0
    }));
    const turretCapOffset = makeOffsetGroup(turretCapPivot, 'turret_cap_offset', [0, 0, 0], [0, 0, 0]);

    const capGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rCap * 0.96, -0.006 * S],
        [L.rCap, 0.004 * S],
        [L.rCap, L.capH * 0.72],
        [L.rCapTop, L.capH],
        [0, L.capH]
    ], lodSeg(24, 14));
    const turretCapMesh = markNamedPart(makeMesh('kazoo_turret_cap', capGeo, matTrim));
    turretCapOffset.add(turretCapMesh);

    // 12 Chunky Knurled Grip Teeth around Cap Perimeter
    const knurlGeo = makeRoundedBox(0.014 * S, L.capH * 0.66, 0.018 * S, 0.004 * S, 2, 2.4);
    for (let ki = 0; ki < 12; ki++) {
        const a = (ki / 12) * Math.PI * 2;
        const knurl = makeMesh(`kazoo_knurl_${ki}`, knurlGeo, matBody);
        knurl.position.set(Math.cos(a) * (L.rCap + 0.002 * S), L.capH * 0.36, Math.sin(a) * (L.rCap + 0.002 * S));
        knurl.rotation.y = -a + Math.PI * 0.5;
        turretCapOffset.add(knurl);
    }
    knurlGeo.dispose();

    // Circular Acoustic Sound-Hole Grille Decal on Cap Top
    const matGrilleDecal = makeCanvasDecal('mat_kazoo_grille_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx2d.fillStyle = '#B88D3E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#5A3E14';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#1B1F26';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * (w * 0.27), cy + Math.sin(ang) * (w * 0.27), w * 0.068, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF3D8';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * (w * 0.27), cy + Math.sin(ang) * (w * 0.27), w * 0.044, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#6E4C1B';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    const capFlatD = L.rCapTop * 2 * 0.88;
    mountSurfaceDecal('kazoo_cap_grille_decal', turretCapMesh, matGrilleDecal, [capFlatD, capFlatD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretCapOffset
    });

    const bossGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.020 * S, 0.011 * S], [0.010 * S, 0.016 * S], [0, 0.017 * S]
    ], lodSeg(14, 10));
    const centerBoss = makeMesh('kazoo_cap_center_boss', bossGeo, matBody);
    centerBoss.position.set(0, L.capH - 0.002 * S, 0);
    turretCapOffset.add(centerBoss);

    // Optional Lanyard Eyelet Lug & Braided Wrist Loop (Asymmetric Focal Detail)
    if (L.hasLanyardLoop) {
        const lugSec = evalBodySection(0.86);
        const lugMesh = markNamedPart(makeMesh('kazoo_lanyard_lug', makeRoundedBox(0.032 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4), matTrim));
        lugMesh.position.set(lugSec.x, lugSec.y + lugSec.ry + 0.008 * S, 0);
        animGroup.add(lugMesh);

        const rLanyardRing = 0.026 * S;
        const ringGeo = new THREE.TorusGeometry(rLanyardRing, 0.006 * S, 8, lodSeg(18, 12));
        const splitRing = makeMesh('kazoo_lanyard_ring', ringGeo, matTrim);
        splitRing.position.set(lugSec.x + 0.014 * S, lugSec.y + lugSec.ry + 0.026 * S, 0);
        splitRing.rotation.y = 0.25;
        animGroup.add(splitRing);
        ringGeo.dispose();

        const cordPts = [
            [lugSec.x + 0.030 * S, lugSec.y + lugSec.ry + 0.024 * S, 0.004 * S],
            [lugSec.x + 0.110 * S, lugSec.y + lugSec.ry + 0.018 * S, 0.038 * S],
            [lugSec.x + 0.165 * S, lugSec.y - 0.018 * S, 0.048 * S],
            [lugSec.x + 0.150 * S, lugSec.y - 0.056 * S, -0.022 * S],
            [lugSec.x + 0.088 * S, lugSec.y + lugSec.ry - 0.005 * S, -0.034 * S],
            [lugSec.x + 0.030 * S, lugSec.y + lugSec.ry + 0.022 * S, -0.006 * S]
        ];
        const cordMesh = makeMesh('kazoo_lanyard_cord', makeTaperedTube(cordPts, 0.0085 * S, lodSeg(20, 12), 8), matLanyard);
        animGroup.add(cordMesh);

        const beadMesh = makeMesh('kazoo_lanyard_bead', makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4), matTrim);
        beadMesh.position.set(lugSec.x + 0.068 * S, lugSec.y + lugSec.ry + 0.016 * S, 0.014 * S);
        animGroup.add(beadMesh);
    }

    // Optional Artisan Walnut Display Stand & Spec Plaque
    let plinthMesh = null;
    if (L.hasDisplayStand) {
        plinthMesh = markNamedPart(makeMesh('kazoo_stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness), matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinthMesh);

        const standTrim = makeMesh('kazoo_stand_trim', makeRoundedBox(L.plinthW + 0.016 * S, 0.022 * S, L.plinthD + 0.016 * S, 0.008 * S, 2, 2.5), matTrim);
        standTrim.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(standTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`kazoo_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin Sculpted U-Cradle Yokes & Soft Felt Pads
        for (const [ci, uCradle] of [0.22, 0.76].entries()) {
            const cSec = evalBodySection(uCradle);
            const tag = ci === 0 ? 'l' : 'r';
            const seatY = cSec.y - cSec.ry + 0.010 * S;
            const postH = Math.max(0.05 * S, seatY - (L.plinthH + 0.004 * S));
            const post = markNamedPart(makeMesh(`kazoo_cradle_post_${tag}`, makeRoundedBox(0.068 * S, postH + 0.024 * S, 0.088 * S, 0.014 * S, 2, 2.5), matTrim));
            post.position.set(cSec.x, L.plinthH + 0.004 * S + postH * 0.5, 0);
            animGroup.add(post);

            const yokePts = [];
            for (let yi = 0; yi <= 8; yi++) {
                const ang = -Math.PI * 0.80 + (yi / 8) * Math.PI * 0.60;
                yokePts.push([
                    cSec.x,
                    cSec.y + Math.sin(ang) * (cSec.ry + 0.016 * S),
                    Math.cos(ang) * (cSec.rz + 0.016 * S)
                ]);
            }
            const yoke = makeMesh(`kazoo_cradle_yoke_${tag}`, makeTaperedTube(yokePts, 0.018 * S, lodSeg(12, 8), 8), matTrim);
            animGroup.add(yoke);

            const feltPts = [];
            for (let fi = 0; fi <= 8; fi++) {
                const ang = -Math.PI * 0.78 + (fi / 8) * Math.PI * 0.56;
                feltPts.push([
                    cSec.x,
                    cSec.y + Math.sin(ang) * (cSec.ry + 0.005 * S),
                    Math.cos(ang) * (cSec.rz + 0.005 * S)
                ]);
            }
            const feltPad = makeMesh(`kazoo_cradle_felt_${tag}`, makeTaperedTube(feltPts, 0.012 * S, lodSeg(12, 8), 6), matFelt);
            animGroup.add(feltPad);
        }

        // Front Spec Nameplate mounted strictly on plinth +Z face
        const plaqueHousing = markNamedPart(makeMesh('kazoo_plaque_bezel', makeRoundedBox(0.38 * S, 0.086 * S, 0.036 * S, 0.010 * S, 2, 2.5), matTrim));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_kazoo_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F7EFE2';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('METAL KAZOO', 34, h * 0.38, w * 0.62);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('RESONATOR MK-I', 34, h * 0.72, w * 0.60);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            for (let x = 0; x <= 110; x += 6) {
                const px = w - 144 + x;
                const py = h * 0.5 + Math.sin(x * 0.19) * 24 * Math.sin((x / 110) * Math.PI);
                if (x === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('kazoo_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const labelY = turretSeatY + L.capH + 0.14 * S;
    addSocket('label_anchor', animGroup, [L.turretX, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(bodyMesh, { name: 'col_kazoo_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_kazoo_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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